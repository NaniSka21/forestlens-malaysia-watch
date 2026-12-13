import { createFileRoute } from '@tanstack/react-router';
import { DiscussionBoard } from '@/components/aftermath/workspace';
import { recoveryOptions } from '@/lib/recovery-queries';
import { RouteProblem } from '@/components/forestlens/primitives';
import { pageHead } from '@/lib/route-meta';
export const Route = createFileRoute('/discussion')({
 loader: async ({context}) => { await context.queryClient.ensureQueryData(recoveryOptions()); },
 head: () => pageHead('Global discussion', 'Discuss public-interest recovery with communities worldwide.'),
 pendingComponent: () => <p role="status">Loading recovery evidence…</p>, errorComponent: RouteProblem, notFoundComponent: RouteProblem,
 component: () => <DiscussionBoard/>,
});
