import { queryOptions } from '@tanstack/react-query';
import { getRecovery } from './recovery.functions';
export const recoveryOptions=()=>queryOptions({queryKey:['recovery'],queryFn:()=>getRecovery(),staleTime:30_000,refetchInterval:60_000});
