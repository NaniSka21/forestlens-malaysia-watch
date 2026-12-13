import { createFileRoute } from '@tanstack/react-router';
import { RecoveryDashboard } from '@/components/aftermath/workspace';
import { recoveryOptions } from '@/lib/recovery-queries';
import { RouteProblem } from '@/components/forestlens/primitives';
import { pageHead } from '@/lib/route-meta';
export const Route = createFileRoute('/aftermath')({
 loader: async ({context}) => { await context.queryClient.ensureQueryData(recoveryOptions()); },
 head: () => pageHead('Recovery intelligence', 'Explore source-backed Shah Alam flood recovery records, dated evidence and information gaps.'),
 pendingComponent: () => <p role="status">Loading recovery evidence…</p>, errorComponent: RouteProblem, notFoundComponent: RouteProblem,
 component: () => <RecoveryDashboard/>,
});
