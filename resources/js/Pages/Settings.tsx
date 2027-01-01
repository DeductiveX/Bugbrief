import AppLayout from '../Components/AppLayout';
import { PageTitle, Panel } from '../Components/Ui';
import { formatCost, formatDate } from '../lib/utils';
import type { UsageLog } from '../types';

export default function Settings({
    settings,
    logs,
}: {
    settings: { provider: string; model: string; max_tokens: number; has_key: boolean; rates: { input: number; output: number } | null };
    logs: UsageLog[];
}) {
    return (
        <AppLayout>
            <PageTitle title="Configuracoes" subtitle="Estado atual do provider de IA, modelo configurado e logs simples de uso." />
            <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
                <Panel>
                    <dl className="space-y-4">
                        <div>
                            <dt className="text-xs uppercase text-zinc-500">Provider</dt>
                            <dd className="mt-1 text-sm text-white">{settings.provider}</dd>
                        </div>
                        <div>
                            <dt className="text-xs uppercase text-zinc-500">Modelo</dt>
                            <dd className="mt-1 text-sm text-white">{settings.model}</dd>
                        </div>
                        <div>
                            <dt className="text-xs uppercase text-zinc-500">Max tokens</dt>
                            <dd className="mt-1 text-sm text-white">{settings.max_tokens}</dd>
                        </div>
                        <div>
                            <dt className="text-xs uppercase text-zinc-500">ANTHROPIC_API_KEY</dt>
                            <dd className="mt-1 text-sm text-white">{settings.has_key ? 'Configurada' : 'Ausente: modo mock'}</dd>
                        </div>
                        <div>
                            <dt className="text-xs uppercase text-zinc-500">Preços por 1.000 tokens</dt>
                            <dd className="mt-1 text-sm text-white">
                                {settings.rates
                                    ? `Entrada ${formatCost(settings.rates.input)} · Saída ${formatCost(settings.rates.output)}`
                                    : 'Sem preços configurados para este modelo'}
                            </dd>
                            <dd className="mt-1 text-xs text-zinc-400">
                                Ajuste os valores no servidor em <code>config/ai.php</code>. Só afetam novas análises.
                            </dd>
                        </div>
                    </dl>
                </Panel>

                <Panel>
                    <h2 className="text-sm font-semibold text-white">Logs recentes</h2>
                    <div className="mt-4 space-y-2">
                        {logs.map((log) => (
                            <div key={log.id} className="grid gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-3 text-sm md:grid-cols-[1fr_90px_90px_120px]">
                                <span className="text-zinc-200">{log.provider} · {log.status}</span>
                                <span className="text-zinc-500">{log.latency_ms}ms</span>
                                <span className="text-zinc-500">{log.prompt_tokens + log.completion_tokens} tokens</span>
                                <span className="text-zinc-500">{formatDate(log.created_at)}</span>
                            </div>
                        ))}
                    </div>
                </Panel>
            </div>
        </AppLayout>
    );
}
