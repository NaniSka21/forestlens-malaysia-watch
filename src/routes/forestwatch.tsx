import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { ForestWatch } from '@/components/forestlens/forestwatch';
import { environmentOptions, communityOptions } from '@/lib/queries';
import { Loading, RouteProblem } from '@/components/forestlens/primitives';
import { pageHead } from '@/lib/route-meta';
export const Route = createFileRoute('/forestwatch')({
 validateSearch: z.object({ state: z.string().optional(), category: z.string().optional(), from: z.string().optional(), to: z.string().optional(), provider: z.string().optional(), observation: z.string().optional(), page: z.number().default(1).catch(1) }),
 loaderDeps: ({search}) => ({country:search.country,window:search.window}),
 loader: async ({context,deps}) => { await Promise.all([context.queryClient.ensureQueryData(environmentOptions(deps.country,deps.window)),context.queryClient.ensureQueryData(communityOptions())]); },
 head: () => pageHead('ForestWatch', 'Explore and filter source-attributed forest and fire observations.'),
 pendingComponent: Loading, errorComponent: RouteProblem, notFoundComponent: RouteProblem,
 component: () => <ForestWatch/>,
});
