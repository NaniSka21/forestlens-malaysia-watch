import { createFileRoute } from '@tanstack/react-router';
import { EvidenceCentre } from '@/components/aftermath/workspace';
import { recoveryOptions } from '@/lib/recovery-queries';
import { RouteProblem } from '@/components/forestlens/primitives';
import { pageHead } from '@/lib/route-meta';
export const Route = createFileRoute('/evidence-centre')({
 loader: async ({context}) => { await context.queryClient.ensureQueryData(recoveryOptions()); },
 head: () => pageHead('Evidence centre', 'Original public sources, publication dates and transparent classifications.'),
 pendingComponent: () => <p role="status">Loading recovery evidence…</p>, errorComponent: RouteProblem, notFoundComponent: RouteProblem,
 component: () => <EvidenceCentre/>,
});
