import { createFileRoute } from '@tanstack/react-router';
import { SubmitRecovery } from '@/components/aftermath/workspace';
import { recoveryOptions } from '@/lib/recovery-queries';
import { RouteProblem } from '@/components/forestlens/primitives';
import { pageHead } from '@/lib/route-meta';
export const Route = createFileRoute('/submit-recovery')({
 loader: async ({context}) => { await context.queryClient.ensureQueryData(recoveryOptions()); },
 head: () => pageHead('Submit recovery report', 'Create a public evidence-led recovery timeline with your ForestLens account.'),
 pendingComponent: () => <p role="status">Loading recovery evidence…</p>, errorComponent: RouteProblem, notFoundComponent: RouteProblem,
 component: () => <SubmitRecovery/>,
});
