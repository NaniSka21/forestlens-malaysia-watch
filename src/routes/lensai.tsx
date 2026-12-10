import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { LensAI } from '@/components/forestlens/lensai';
import { environmentOptions, communityOptions } from '@/lib/queries';
import { Loading, RouteProblem } from '@/components/forestlens/primitives';
import { pageHead } from '@/lib/route-meta';
export const Route = createFileRoute('/lensai')({
 validateSearch: z.object({ before: z.string().optional(), after: z.string().optional() }),
 loaderDeps: ({search}) => ({country:search.country,window:search.window}),
 loader: async ({context,deps}) => { await Promise.all([context.queryClient.ensureQueryData(environmentOptions(deps.country,deps.window)),context.queryClient.ensureQueryData(communityOptions())]); },
 head: () => pageHead('LensAI', 'Compare satellite context and generate evidence-based forest research reports.'),
 pendingComponent: Loading, errorComponent: RouteProblem, notFoundComponent: RouteProblem,
 component: () => <LensAI/>,
});
