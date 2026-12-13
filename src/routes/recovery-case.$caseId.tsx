import { createFileRoute, getRouteApi, notFound } from '@tanstack/react-router';
import { CaseDetail } from '@/components/aftermath/workspace';
import { recoveryOptions } from '@/lib/recovery-queries';
import { RouteProblem } from '@/components/forestlens/primitives';
import { pageHead } from '@/lib/route-meta';
export const Route = createFileRoute('/recovery-case/$caseId')({
 loader: async ({context,params}) => { const data=await context.queryClient.ensureQueryData(recoveryOptions()); if(!data.cases.some(c=>c.id===params.caseId))throw notFound(); },
 head: () => pageHead('Recovery timeline', 'Dated source evidence and known recovery information gaps for a public facility.'),
 pendingComponent: () => <p role="status">Loading case evidence…</p>, errorComponent: RouteProblem, notFoundComponent: RouteProblem,
 component: CasePage,
});
function CasePage(){const {caseId}=getRouteApi('/recovery-case/$caseId').useParams();return <CaseDetail id={caseId}/>;}
