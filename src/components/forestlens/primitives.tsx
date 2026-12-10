import type { ReactNode } from 'react';
import { ArrowUpRight, CircleAlert, LoaderCircle } from 'lucide-react';
import { Link, useSearch } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { environmentOptions, communityOptions } from '@/lib/queries';
export function useEnvironment() { const s = useSearch({ strict: false }); return useSuspenseQuery(environmentOptions(s.country ?? 'MYS', s.window ?? '7d')).data; }
export function useCommunity() { return useSuspenseQuery(communityOptions()).data; }
export function Panel({ title, eyebrow, action, children, className = '' }: { title: string; eyebrow?: string; action?: ReactNode; children: ReactNode; className?: string }) { return <section className={`panel ${className}`}><header className="panel-heading"><div>{eyebrow && <div className="eyebrow mb-1">{eyebrow}</div>}<h2>{title}</h2></div>{action}</header>{children}</section>; }
export function Badge({ children, tone = 'muted' }: { children: ReactNode; tone?: 'primary' | 'fire' | 'muted' | 'info' | 'warning' }) { return <span className={`badge badge-${tone}`}>{children}</span>; }
export function Empty({ title, children }: { title: string; children: ReactNode }) { return <div className="empty-state"><CircleAlert size={25}/><h3>{title}</h3><p>{children}</p></div>; }
export function Loading() { return <div className="loading-page"><LoaderCircle size={24} className="animate-spin text-primary"/><h2>Gathering forest intelligence</h2><p>Connecting to environmental sources. Each source is checked independently.</p></div>; }
export function PageHeading({ kicker, title, text, action }: { kicker: string; title: string; text: string; action?: ReactNode }) { return <div className="page-heading"><div><div className="eyebrow text-primary">{kicker}</div><h1>{title}</h1><p>{text}</p></div>{action}</div>; }
export function RouteProblem() { return <Empty title="This view could not load">Please refresh to try connecting again. <Link to="/">Return to overview</Link></Empty>; }
export function TextLink({ to, children }: { to: '/' | '/forestwatch' | '/lensai' | '/earthmap' | '/ecoreport' | '/regrow' | '/global-data' | '/analytics' | '/research-library' | '/settings'; children: ReactNode }) { const s = useSearch({ strict: false }); return <Link className="text-link" to={to} search={{ country: s.country ?? 'MYS' }}>{children}<ArrowUpRight size={14}/></Link>; }
export const formatNumber = (n: number | null | undefined) => n == null ? 'Unavailable' : Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 2 }).format(n);
export const shortDate = (v: string) => v.slice(0,10);
