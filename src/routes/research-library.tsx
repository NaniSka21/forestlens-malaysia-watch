import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { GlobalData } from '@/components/forestlens/data-pages';
import { environmentOptions, communityOptions } from '@/lib/queries';
import { Loading, RouteProblem } from '@/components/forestlens/primitives';
import { pageHead } from '@/lib/route-meta';
export const Route = createFileRoute('/research-library')({
 
 loaderDeps: ({search}) => ({country:search.country,window:search.window}),
 loader: async ({context,deps}) => { await Promise.all([context.queryClient.ensureQueryData(environmentOptions(deps.country,deps.window)),context.queryClient.ensureQueryData(communityOptions())]); },
 head: () => pageHead('Research Library', 'Explore environmental research organisations and original dataset documentation.'),
 pendingComponent: Loading, errorComponent: RouteProblem, notFoundComponent: RouteProblem,
 component: () => <GlobalData library/>,
});
