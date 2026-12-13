import { createFileRoute } from '@tanstack/react-router';
import { Methodology } from '@/components/aftermath/workspace';
import { recoveryOptions } from '@/lib/recovery-queries';
import { RouteProblem } from '@/components/forestlens/primitives';
import { pageHead } from '@/lib/route-meta';
export const Route = createFileRoute('/recovery-methodology')({
 loader: async ({context}) => { await context.queryClient.ensureQueryData(recoveryOptions()); },
 head: () => pageHead('Recovery methodology', 'Understand recovery information gaps without inferring agency inaction.'),
 pendingComponent: () => <p role="status">Loading recovery evidence…</p>, errorComponent: RouteProblem, notFoundComponent: RouteProblem,
 component: () => <Methodology/>,
});
