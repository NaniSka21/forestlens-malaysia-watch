CREATE TABLE public.eco_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL CHECK (char_length(title) BETWEEN 3 AND 160),
  description text NOT NULL CHECK (char_length(description) BETWEEN 10 AND 4000),
  category text NOT NULL CHECK (category IN ('tree_cover_loss','forest_disturbance','potential_deforestation','forest_degradation','fire','regrowth','restoration','wildlife','other')),
  country text NOT NULL DEFAULT 'Malaysia',
  iso3 text NOT NULL DEFAULT 'MYS' CHECK (char_length(iso3) = 3),
  state text,
  district text,
  latitude double precision NOT NULL CHECK (latitude BETWEEN -90 AND 90),
  longitude double precision NOT NULL CHECK (longitude BETWEEN -180 AND 180),
  observed_at date NOT NULL,
  reporter_name text CHECK (reporter_name IS NULL OR char_length(reporter_name) <= 80),
  evidence_url text CHECK (evidence_url IS NULL OR char_length(evidence_url) <= 500),
  status text NOT NULL DEFAULT 'unverified' CHECK (status IN ('unverified','under_review','verified','rejected')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX eco_reports_iso3_idx ON public.eco_reports (iso3);
CREATE INDEX eco_reports_created_idx ON public.eco_reports (created_at DESC);
GRANT SELECT, INSERT ON public.eco_reports TO anon, authenticated;
GRANT ALL ON public.eco_reports TO service_role;
ALTER TABLE public.eco_reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read community reports" ON public.eco_reports FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can submit unverified reports" ON public.eco_reports FOR INSERT TO anon, authenticated WITH CHECK (status = 'unverified');

CREATE TABLE public.restoration_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 3 AND 160),
  organisation text CHECK (organisation IS NULL OR char_length(organisation) <= 160),
  country text NOT NULL DEFAULT 'Malaysia',
  iso3 text NOT NULL DEFAULT 'MYS' CHECK (char_length(iso3) = 3),
  state text,
  latitude double precision NOT NULL CHECK (latitude BETWEEN -90 AND 90),
  longitude double precision NOT NULL CHECK (longitude BETWEEN -180 AND 180),
  area_ha numeric CHECK (area_ha IS NULL OR area_ha >= 0),
  start_date date,
  species text CHECK (species IS NULL OR char_length(species) <= 500),
  status text NOT NULL DEFAULT 'planned' CHECK (status IN ('planned','active','monitoring','completed')),
  source_url text CHECK (source_url IS NULL OR char_length(source_url) <= 500),
  notes text CHECK (notes IS NULL OR char_length(notes) <= 2000),
  verification text NOT NULL DEFAULT 'self_reported' CHECK (verification IN ('self_reported','verified')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX restoration_projects_iso3_idx ON public.restoration_projects (iso3);
GRANT SELECT, INSERT ON public.restoration_projects TO anon, authenticated;
GRANT ALL ON public.restoration_projects TO service_role;
ALTER TABLE public.restoration_projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read restoration projects" ON public.restoration_projects FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can register self-reported projects" ON public.restoration_projects FOR INSERT TO anon, authenticated WITH CHECK (verification = 'self_reported');