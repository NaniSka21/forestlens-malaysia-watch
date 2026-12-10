import { queryOptions } from '@tanstack/react-query';
import { getEnvironment } from './environment.functions';
import { getCommunity } from './community.functions';
export const environmentOptions = (country = 'MYS', window = '7d') => queryOptions({ queryKey: ['environment', country, window], queryFn: () => getEnvironment({ data: { country, window } }), staleTime: 5 * 60_000 });
export const communityOptions = () => queryOptions({ queryKey: ['community'], queryFn: () => getCommunity(), staleTime: 60_000 });
