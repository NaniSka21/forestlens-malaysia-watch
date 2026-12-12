CREATE TABLE public.recovery_cases (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), owner_id uuid NOT NULL, title text NOT NULL CHECK(length(title) BETWEEN 5 AND 160), description text NOT NULL CHECK(length(description) BETWEEN 20 AND 5000), country text NOT NULL DEFAULT 'MYS', state text NOT NULL, district text NOT NULL DEFAULT '', incident text NOT NULL, category text NOT NULL, latitude double precision NOT NULL CHECK(latitude BETWEEN -90 AND 90), longitude double precision NOT NULL CHECK(longitude BETWEEN -180 AND 180), status text NOT NULL DEFAULT 'reported' CHECK(status IN ('reported','awaiting_assessment','assessment_documented','recovery_planned','recovery_in_progress','reported_completed','independently_verified_completed')), verification text NOT NULL DEFAULT 'unverified' CHECK(verification IN ('unverified','independently_verified')), organisation text, organisation_source text, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX recovery_cases_owner_idx ON public.recovery_cases(owner_id, created_at DESC);
CREATE INDEX recovery_cases_country_idx ON public.recovery_cases(country, state, created_at DESC);
GRANT SELECT ON public.recovery_cases TO anon, authenticated;
GRANT INSERT, UPDATE ON public.recovery_cases TO authenticated;
GRANT ALL ON public.recovery_cases TO service_role;
ALTER TABLE public.recovery_cases ENABLE ROW LEVEL SECURITY;
CREATE POLICY recovery_cases_read ON public.recovery_cases FOR SELECT TO anon, authenticated USING(true);
CREATE POLICY recovery_cases_insert ON public.recovery_cases FOR INSERT TO authenticated WITH CHECK(owner_id=(select auth.uid()));
CREATE POLICY recovery_cases_update ON public.recovery_cases FOR UPDATE TO authenticated USING(owner_id=(select auth.uid())) WITH CHECK(owner_id=(select auth.uid()));
CREATE TABLE public.recovery_events (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), case_id uuid NOT NULL REFERENCES public.recovery_cases(id), author_id uuid NOT NULL, kind text NOT NULL CHECK(kind IN ('report','assessment','plan','progress','completion','verification','revision')), title text NOT NULL CHECK(length(title) BETWEEN 3 AND 160), body text NOT NULL CHECK(length(body) BETWEEN 10 AND 5000), source_url text, source_name text, published_at date NOT NULL DEFAULT current_date, attachments text[] NOT NULL DEFAULT '{}', classification text NOT NULL DEFAULT 'community_unverified' CHECK(classification IN ('community_unverified','independently_verified')), created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX recovery_events_case_idx ON public.recovery_events(case_id, created_at);
CREATE INDEX recovery_events_author_idx ON public.recovery_events(author_id);
GRANT SELECT ON public.recovery_events TO anon, authenticated;
GRANT INSERT ON public.recovery_events TO authenticated;
GRANT ALL ON public.recovery_events TO service_role;
ALTER TABLE public.recovery_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY recovery_events_read ON public.recovery_events FOR SELECT TO anon, authenticated USING(true);
CREATE POLICY recovery_events_insert ON public.recovery_events FOR INSERT TO authenticated WITH CHECK(author_id=(select auth.uid()) AND classification='community_unverified' AND kind NOT IN ('verification','report','revision'));
CREATE TABLE public.recovery_discussions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), author_id uuid NOT NULL, display_name text NOT NULL CHECK(length(display_name) BETWEEN 2 AND 80), title text NOT NULL CHECK(length(title) BETWEEN 5 AND 160), body text NOT NULL CHECK(length(body) BETWEEN 20 AND 5000), country text NOT NULL DEFAULT 'GLOBAL', created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX recovery_discussions_author_idx ON public.recovery_discussions(author_id);
CREATE INDEX recovery_discussions_created_idx ON public.recovery_discussions(created_at DESC);
GRANT SELECT ON public.recovery_discussions TO anon, authenticated;
GRANT INSERT ON public.recovery_discussions TO authenticated;
GRANT ALL ON public.recovery_discussions TO service_role;
ALTER TABLE public.recovery_discussions ENABLE ROW LEVEL SECURITY;
CREATE POLICY recovery_discussions_read ON public.recovery_discussions FOR SELECT TO anon, authenticated USING(true);
CREATE POLICY recovery_discussions_insert ON public.recovery_discussions FOR INSERT TO authenticated WITH CHECK(author_id=(select auth.uid()));
CREATE TABLE public.recovery_comments (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), discussion_id uuid NOT NULL REFERENCES public.recovery_discussions(id), author_id uuid NOT NULL, display_name text NOT NULL CHECK(length(display_name) BETWEEN 2 AND 80), body text NOT NULL CHECK(length(body) BETWEEN 5 AND 3000), created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX recovery_comments_discussion_idx ON public.recovery_comments(discussion_id, created_at);
CREATE INDEX recovery_comments_author_idx ON public.recovery_comments(author_id);
GRANT SELECT ON public.recovery_comments TO anon, authenticated;
GRANT INSERT ON public.recovery_comments TO authenticated;
GRANT ALL ON public.recovery_comments TO service_role;
ALTER TABLE public.recovery_comments ENABLE ROW LEVEL SECURITY;
CREATE POLICY recovery_comments_read ON public.recovery_comments FOR SELECT TO anon, authenticated USING(true);
CREATE POLICY recovery_comments_insert ON public.recovery_comments FOR INSERT TO authenticated WITH CHECK(author_id=(select auth.uid()));
CREATE TABLE public.recovery_bookmarks (
 owner_id uuid NOT NULL, case_id uuid NOT NULL REFERENCES public.recovery_cases(id), created_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(owner_id,case_id)
);
CREATE INDEX recovery_bookmarks_case_idx ON public.recovery_bookmarks(case_id);
GRANT SELECT, INSERT, DELETE ON public.recovery_bookmarks TO authenticated;
GRANT ALL ON public.recovery_bookmarks TO service_role;
ALTER TABLE public.recovery_bookmarks ENABLE ROW LEVEL SECURITY;
CREATE POLICY recovery_bookmarks_read ON public.recovery_bookmarks FOR SELECT TO authenticated USING(owner_id=(select auth.uid()));
CREATE POLICY recovery_bookmarks_insert ON public.recovery_bookmarks FOR INSERT TO authenticated WITH CHECK(owner_id=(select auth.uid()));
CREATE POLICY recovery_bookmarks_delete ON public.recovery_bookmarks FOR DELETE TO authenticated USING(owner_id=(select auth.uid()));
CREATE FUNCTION public.guard_recovery_case() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$
BEGIN
 IF TG_OP='INSERT' THEN
  IF auth.role() IS DISTINCT FROM 'service_role' THEN NEW.status:='reported'; NEW.verification:='unverified'; NEW.created_at:=now(); NEW.updated_at:=now(); END IF;
 ELSE
  IF NEW.owner_id IS DISTINCT FROM OLD.owner_id OR NEW.id IS DISTINCT FROM OLD.id OR NEW.created_at IS DISTINCT FROM OLD.created_at THEN RAISE EXCEPTION 'Record identity cannot change'; END IF;
  IF auth.role() IS DISTINCT FROM 'service_role' AND (NEW.verification IS DISTINCT FROM OLD.verification OR NEW.status='independently_verified_completed') THEN RAISE EXCEPTION 'Independent verification requires a trusted review'; END IF;
  NEW.updated_at:=now();
 END IF;
 IF NEW.organisation IS NOT NULL AND (NEW.organisation_source IS NULL OR NEW.organisation_source !~ '^https://') THEN RAISE EXCEPTION 'A public organisation source is required'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER guard_recovery_case BEFORE INSERT OR UPDATE ON public.recovery_cases FOR EACH ROW EXECUTE FUNCTION public.guard_recovery_case();
CREATE FUNCTION public.log_recovery_case() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 INSERT INTO public.recovery_events(case_id,author_id,kind,title,body) VALUES(NEW.id,NEW.owner_id,CASE WHEN TG_OP='INSERT' THEN 'report' ELSE 'revision' END,CASE WHEN TG_OP='INSERT' THEN 'Original community report' ELSE 'Case updated: '||replace(NEW.status,'_',' ') END,NEW.description);
 RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.log_recovery_case() FROM public,anon,authenticated;
CREATE TRIGGER log_recovery_case AFTER INSERT OR UPDATE ON public.recovery_cases FOR EACH ROW EXECUTE FUNCTION public.log_recovery_case();
CREATE FUNCTION public.guard_recovery_event() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$
BEGIN
 IF auth.role() IS DISTINCT FROM 'service_role' THEN NEW.classification:='community_unverified'; NEW.created_at:=now(); IF NEW.kind='verification' THEN RAISE EXCEPTION 'Independent verification requires a trusted review'; END IF; END IF;
 IF NEW.published_at>current_date THEN RAISE EXCEPTION 'Evidence date cannot be in the future'; END IF;
 IF NEW.source_url IS NOT NULL AND NEW.source_url !~ '^https://' THEN RAISE EXCEPTION 'Source must use HTTPS'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER guard_recovery_event BEFORE INSERT ON public.recovery_events FOR EACH ROW EXECUTE FUNCTION public.guard_recovery_event();
ALTER PUBLICATION supabase_realtime ADD TABLE public.recovery_cases, public.recovery_events, public.recovery_discussions, public.recovery_comments;