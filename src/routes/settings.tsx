import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { SettingsPage } from '@/components/forestlens/settings';
import { environmentOptions, communityOptions } from '@/lib/queries';
import { Loading, RouteProblem } from '@/components/forestlens/primitives';
import { pageHead } from '@/lib/route-meta';
export const Route = createFileRoute('/settings')({
 
 loaderDeps: ({search}) => ({country:search.country,window:search.window}),
 loader: async ({context,deps}) => { await Promise.all([context.queryClient.ensureQueryData(environmentOptions(deps.country,deps.window)),context.queryClient.ensureQueryData(communityOptions())]); },
 head: () => pageHead('Settings', 'Manage your private researcher profile and evidence workspace.'),
 pendingComponent: Loading, errorComponent: RouteProblem, notFoundComponent: RouteProblem,
 component: () => <SettingsPage/>,
});
