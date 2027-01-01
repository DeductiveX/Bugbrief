import { Link } from '@inertiajs/react';
import { ArrowRight, Bug, Clock3, Cpu, DatabaseZap, DollarSign } from 'lucide-react';
import AppLayout from '../Components/AppLayout';
import { EmptyState, PageTitle, Panel, SeverityBadge } from '../Components/Ui';
import { formatCost, formatDate } from '../lib/utils';
import type { BugAnalysis, UsageLog } from '../types';

export default function Dashboard({
    stats,
    recentAnalyses,
    usageLogs,
}: {
    stats: { analyses: number; critical: number; mocked: number; tokens: number; monthCost: number | null; unpriced: number };
    recentAnalyses: BugAnalysis[];
    usageLogs: UsageLog[];
}) {
    const cards = [
        ['Analises', stats.analyses, Bug],
        ['Criticas/altas', stats.critical, DatabaseZap],
        ['Mock runs', stats.mocked, Cpu],
        ['Tokens', stats.tokens, Clock3],
    ] as const;

    return (
        <AppLayout>
            <PageTitle
                title="BugBrief AI"
                subtitle="Transforme stack traces, mensagens soltas e relatos de bug em relatórios técnicos claros, com issue pronta para o time agir."
            />

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                {cards.map(([label, value, Icon]) => (
                    <Panel key={label}>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-zinc-500">{label}</span>
                            <Icon className="h-4 w-4 text-cyan-300" />
                        </div>
                        <p className="mt-4 text-3xl font-semibold text-white">{value}</p>
                    </Panel>
                ))}
                <Panel>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-zinc-500">Custo estimado no mês</span>
                        <DollarSign className="h-4 w-4 text-cyan-300" />
                    </div>
                    <p className="mt-4 break-words text-xl font-semibold text-white">{formatCost(stats.monthCost)}</p>
                    {stats.unpriced > 0 && (
                        <Link href="/settings" className="text-xs text-amber-300">
                            Sem estimativa em {stats.unpriced} {stats.unpriced === 1 ? 'registro' : 'registros'}
                        </Link>
                    )}
                </Panel>
            </div>

            <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
                <Panel>
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-sm font-semibold text-white">Analises recentes</h2>
                        <Link href="/analyses" className="inline-flex items-center gap-1 text-xs text-cyan-200">
                            Ver historico <ArrowRight className="h-3 w-3" />
                        </Link>
                    </div>
                    {recentAnalyses.length === 0 ? (
                        <EmptyState title="Nenhuma analise ainda" text="Cole um erro real ou use o modo mock para criar o primeiro relatório." />
                    ) : (
                        <div className="space-y-3">
                            {recentAnalyses.map((analysis) => (
                                <Link
                                    key={analysis.id}
                                    href={`/analyses/${analysis.id}`}
                                    className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan-300/40 hover:bg-white/[0.06]"
                                >
                                    <div>
                                        <p className="line-clamp-1 text-sm font-medium text-zinc-100">{analysis.title}</p>
                                        <p className="mt-1 text-xs text-zinc-500">{analysis.stack} · {formatDate(analysis.created_at)}</p>
                                    </div>
                                    <SeverityBadge severity={analysis.severity} />
                                </Link>
                            ))}
                        </div>
                    )}
                </Panel>

                <Panel>
                    <h2 className="mb-4 text-sm font-semibold text-white">Uso da IA</h2>
                    <div className="space-y-3">
                        {usageLogs.length === 0 ? (
                            <EmptyState title="Sem logs" text="Os eventos aparecem aqui após cada análise." />
                        ) : usageLogs.map((log) => (
                            <div key={log.id} className="rounded-lg border border-white/10 bg-black/20 p-3">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="capitalize text-zinc-200">{log.provider}</span>
                                    <span className="text-xs text-zinc-500">{log.latency_ms}ms</span>
                                </div>
                                <p className="mt-1 text-xs text-zinc-500">
                                    {log.mocked ? 'Mock' : 'Real'} · {log.prompt_tokens + log.completion_tokens} tokens
                                </p>
                            </div>
                        ))}
                    </div>
                </Panel>
            </div>
        </AppLayout>
    );
}
