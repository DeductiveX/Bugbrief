import { Link } from '@inertiajs/react';
import AppLayout from '../../Components/AppLayout';
import { EmptyState, PageTitle, Panel, SeverityBadge } from '../../Components/Ui';
import { formatCost, formatDate } from '../../lib/utils';

type Row = {
    id: number;
    title: string;
    stack: string;
    severity: string;
    provider: string;
    estimated_cost_usd: number | null;
    created_at: string;
};

export default function Index({ analyses }: { analyses: { data: Row[] } }) {
    return (
        <AppLayout>
            <PageTitle title="Historico" subtitle="Todas as analises salvas localmente para consulta, comparação e reuso em issues." />
            <Panel>
                {analyses.data.length === 0 ? (
                    <EmptyState title="Historico vazio" text="Crie sua primeira analise para ver o arquivo tecnico aqui." />
                ) : (
                    <div className="overflow-hidden rounded-lg border border-white/10">
                        {analyses.data.map((analysis) => (
                            <Link
                                key={analysis.id}
                                href={`/analyses/${analysis.id}`}
                                className="grid gap-3 border-b border-white/10 bg-white/[0.02] p-4 transition last:border-b-0 hover:bg-white/[0.06] md:grid-cols-[1fr_120px_120px_120px]"
                            >
                                <div>
                                    <p className="line-clamp-1 text-sm font-medium text-white">{analysis.title}</p>
                                    <p className="mt-1 text-xs text-zinc-500">{formatDate(analysis.created_at)}</p>
                                    <p className="mt-1 text-xs text-zinc-400">
                                        Custo estimado · {formatCost(analysis.estimated_cost_usd)}
                                    </p>
                                </div>
                                <span className="text-sm text-zinc-400">{analysis.stack}</span>
                                <span className="text-sm text-zinc-400">{analysis.provider}</span>
                                <SeverityBadge severity={analysis.severity} />
                            </Link>
                        ))}
                    </div>
                )}
            </Panel>
        </AppLayout>
    );
}
