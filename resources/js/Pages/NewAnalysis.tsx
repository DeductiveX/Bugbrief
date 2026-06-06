import { useForm } from '@inertiajs/react';
import { Loader2, WandSparkles } from 'lucide-react';
import AppLayout from '../Components/AppLayout';
import { PageTitle, Panel } from '../Components/Ui';
import type { Template } from '../types';

const stacks = ['Laravel', 'PHP', 'React', 'JavaScript', 'Python', 'SQL', 'Outro'];

export default function NewAnalysis({ templates }: { templates: Template[] }) {
    const { data, setData, post, processing, errors } = useForm({
        input: '',
        stack: 'Laravel',
        detail_level: 'padrao',
    });

    function submit(event: React.FormEvent) {
        event.preventDefault();
        post('/analyses');
    }

    return (
        <AppLayout>
            <PageTitle
                title="Nova analise"
                subtitle="Cole um stack trace, log de produção ou descrição de bug. O BugBrief gera diagnóstico, causa provável, correção e issue em markdown."
            />

            <form onSubmit={submit} className="grid gap-6 xl:grid-cols-[1.3fr_0.8fr]">
                <Panel>
                    <label className="text-sm font-medium text-zinc-200">Erro, stack trace ou descricao</label>
                    <textarea
                        value={data.input}
                        onChange={(event) => setData('input', event.target.value)}
                        placeholder={'Illuminate\\Database\\QueryException: SQLSTATE[23000]...'}
                        className="mt-3 min-h-[420px] w-full resize-y rounded-lg border border-white/10 bg-black/35 p-4 font-mono text-sm leading-6 text-zinc-100 outline-none transition placeholder:text-zinc-700 focus:border-cyan-300/50 focus:ring-4 focus:ring-cyan-300/10"
                    />
                    {errors.input && <p className="mt-2 text-sm text-rose-300">{errors.input}</p>}
                </Panel>

                <div className="space-y-6">
                    <Panel>
                        <h2 className="text-sm font-semibold text-white">Contexto</h2>
                        <div className="mt-4 grid grid-cols-2 gap-2">
                            {stacks.map((stack) => (
                                <button
                                    key={stack}
                                    type="button"
                                    onClick={() => setData('stack', stack)}
                                    className={`rounded-lg border px-3 py-2 text-sm transition ${
                                        data.stack === stack
                                            ? 'border-cyan-300/60 bg-cyan-300/10 text-cyan-100'
                                            : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
                                    }`}
                                >
                                    {stack}
                                </button>
                            ))}
                        </div>

                        <label className="mt-5 block text-sm font-medium text-zinc-300">Nivel de detalhe</label>
                        <select
                            value={data.detail_level}
                            onChange={(event) => setData('detail_level', event.target.value)}
                            className="mt-2 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-cyan-300/50"
                        >
                            <option value="rapido">Rapido</option>
                            <option value="padrao">Padrao</option>
                            <option value="profundo">Profundo</option>
                        </select>

                        <button
                            type="submit"
                            disabled={processing}
                            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-300 px-4 py-3 text-sm font-semibold text-black transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <WandSparkles className="h-4 w-4" />}
                            Gerar BugBrief
                        </button>
                    </Panel>

                    <Panel>
                        <h2 className="text-sm font-semibold text-white">Templates</h2>
                        <div className="mt-3 space-y-3">
                            {templates.map((template) => (
                                <div key={template.id} className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                                    <p className="text-sm font-medium text-zinc-200">{template.name}</p>
                                    <p className="mt-1 text-xs leading-5 text-zinc-500">{template.description}</p>
                                </div>
                            ))}
                        </div>
                    </Panel>
                </div>
            </form>
        </AppLayout>
    );
}
