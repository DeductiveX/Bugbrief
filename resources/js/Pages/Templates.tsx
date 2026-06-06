import AppLayout from '../Components/AppLayout';
import { EmptyState, PageTitle, Panel } from '../Components/Ui';
import type { Template } from '../types';

export default function Templates({ templates }: { templates: Template[] }) {
    return (
        <AppLayout>
            <PageTitle title="Templates" subtitle="Modelos de prompt para padronizar relatórios entre stacks e times." />
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {templates.length === 0 ? (
                    <Panel className="md:col-span-2 xl:col-span-3">
                        <EmptyState title="Nenhum template" text="Rode os seeders para criar os modelos iniciais." />
                    </Panel>
                ) : templates.map((template) => (
                    <Panel key={template.id}>
                        <div className="flex items-start justify-between gap-3">
                            <h2 className="text-sm font-semibold text-white">{template.name}</h2>
                            <span className="rounded-full border border-white/10 px-2 py-1 text-xs text-zinc-400">
                                {template.stack ?? 'Global'}
                            </span>
                        </div>
                        <p className="mt-3 text-sm leading-6 text-zinc-500">{template.description}</p>
                        <p className="mt-4 rounded-lg border border-white/10 bg-black/30 p-3 text-xs leading-5 text-zinc-400">{template.body}</p>
                    </Panel>
                ))}
            </div>
        </AppLayout>
    );
}
