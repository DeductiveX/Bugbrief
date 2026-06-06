import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import AppLayout from '../../Components/AppLayout';
import { PageTitle, Panel, SeverityBadge } from '../../Components/Ui';
import type { BugAnalysis } from '../../types';

const tabs = [
    ['summary', 'Resumo'],
    ['likely_cause', 'Causa'],
    ['impact', 'Impacto'],
    ['fix_suggestion', 'Correcao'],
] as const;

export default function Show({ analysis }: { analysis: BugAnalysis }) {
    const [active, setActive] = useState<(typeof tabs)[number][0]>('summary');
    const [copied, setCopied] = useState(false);

    async function copyMarkdown() {
        await navigator.clipboard.writeText(analysis.markdown_issue || analysis.result.markdown_issue);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1600);
    }

    return (
        <AppLayout>
            <PageTitle title={analysis.title} subtitle={`${analysis.stack} · ${analysis.provider} · ${analysis.model}`} />

            <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
                <div className="space-y-6">
                    <Panel>
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                            <SeverityBadge severity={analysis.severity} />
                            <button
                                onClick={copyMarkdown}
                                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-zinc-200 transition hover:border-cyan-300/40 hover:text-white"
                            >
                                {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
                                {copied ? 'Copiado' : 'Copiar markdown'}
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {tabs.map(([key, label]) => (
                                <button
                                    key={key}
                                    onClick={() => setActive(key)}
                                    className={`rounded-lg px-3 py-2 text-sm transition ${
                                        active === key ? 'bg-cyan-300 text-black' : 'bg-white/[0.05] text-zinc-400 hover:text-white'
                                    }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                        <p className="mt-5 whitespace-pre-line text-sm leading-7 text-zinc-300">{analysis.result[active]}</p>
                    </Panel>

                    <Panel>
                        <h2 className="text-sm font-semibold text-white">Issue pronta</h2>
                        <pre className="mt-4 max-h-[520px] overflow-auto rounded-lg border border-white/10 bg-black/40 p-4 text-xs leading-6 text-zinc-300">
                            {analysis.markdown_issue || analysis.result.markdown_issue}
                        </pre>
                    </Panel>
                </div>

                <div className="space-y-6">
                    <Panel>
                        <h2 className="text-sm font-semibold text-white">Arquivos provaveis</h2>
                        <ul className="mt-4 space-y-2">
                            {analysis.result.probable_files.map((file) => (
                                <li key={file} className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-xs text-cyan-100">
                                    {file}
                                </li>
                            ))}
                        </ul>
                    </Panel>

                    <Panel>
                        <h2 className="text-sm font-semibold text-white">Passos para reproduzir</h2>
                        <ol className="mt-4 space-y-3">
                            {analysis.result.reproduction_steps.map((step, index) => (
                                <li key={step} className="flex gap-3 text-sm leading-6 text-zinc-300">
                                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-cyan-300/10 text-xs text-cyan-100">{index + 1}</span>
                                    {step}
                                </li>
                            ))}
                        </ol>
                    </Panel>

                    <Panel>
                        <h2 className="text-sm font-semibold text-white">Checklist de teste</h2>
                        <ul className="mt-4 space-y-2">
                            {analysis.result.test_checklist.map((item) => (
                                <li key={item} className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-zinc-300">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </Panel>
                </div>
            </div>
        </AppLayout>
    );
}
