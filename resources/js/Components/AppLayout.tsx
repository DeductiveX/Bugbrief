import { Link, usePage } from '@inertiajs/react';
import {
    Activity,
    Bot,
    ClipboardList,
    FileText,
    History,
    Plus,
    Settings,
    Sparkles,
} from 'lucide-react';
import type { PropsWithChildren } from 'react';
import { cn } from '../lib/utils';

const nav = [
    { href: '/', label: 'Dashboard', icon: Activity },
    { href: '/analyses/new', label: 'Nova analise', icon: Plus },
    { href: '/analyses', label: 'Historico', icon: History },
    { href: '/templates', label: 'Templates', icon: ClipboardList },
    { href: '/settings', label: 'Settings', icon: Settings },
];

export default function AppLayout({ children }: PropsWithChildren) {
    const { url, props } = usePage<{ app: { mock_mode: boolean; model: string } }>();

    return (
        <div className="min-h-screen overflow-hidden bg-[#06070a] text-zinc-100">
            <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(88,215,255,0.12),transparent_28%),radial-gradient(circle_at_82%_6%,rgba(255,214,102,0.1),transparent_26%),linear-gradient(180deg,#090b10_0%,#06070a_46%,#08090d_100%)]" />
            <div className="relative flex min-h-screen">
                <aside className="hidden w-72 shrink-0 border-r border-white/10 bg-black/20 px-4 py-5 backdrop-blur-xl lg:block">
                    <Link href="/" className="flex items-center gap-3 px-2">
                        <span className="grid h-10 w-10 place-items-center rounded-lg bg-cyan-400 text-black shadow-[0_0_28px_rgba(88,215,255,0.35)]">
                            <Bot className="h-5 w-5" />
                        </span>
                        <span>
                            <span className="block text-sm font-semibold">BugBrief AI</span>
                            <span className="text-xs text-zinc-500">Open-source bug reports</span>
                        </span>
                    </Link>

                    <nav className="mt-8 space-y-1">
                        {nav.map((item) => {
                            const active = url === item.href || (item.href !== '/' && url.startsWith(item.href));
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-zinc-400 transition hover:bg-white/[0.06] hover:text-white',
                                        active && 'bg-white/[0.08] text-white shadow-inner shadow-white/5',
                                    )}
                                >
                                    <item.icon className="h-4 w-4" />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="glass-panel mt-8 rounded-lg p-4">
                        <div className="flex items-center gap-2 text-sm font-medium">
                            <Sparkles className="h-4 w-4 text-cyan-300" />
                            {props.app.mock_mode ? 'Mock ativo' : 'Anthropic ativo'}
                        </div>
                        <p className="mt-2 text-xs leading-5 text-zinc-500">
                            {props.app.mock_mode
                                ? 'Sem chave configurada. O projeto continua 100% demonstravel.'
                                : `Modelo ${props.app.model} pronto para analises reais.`}
                        </p>
                    </div>
                </aside>

                <main className="flex min-w-0 flex-1 flex-col">
                    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-white/10 bg-[#06070a]/80 px-4 backdrop-blur-xl lg:px-8">
                        <div className="flex items-center gap-3">
                            <FileText className="h-5 w-5 text-cyan-300" />
                            <span className="text-sm font-medium text-zinc-300">Technical reports from messy bugs</span>
                        </div>
                        <Link
                            href="/analyses/new"
                            className="inline-flex items-center gap-2 rounded-lg bg-cyan-300 px-3 py-2 text-sm font-semibold text-black transition hover:bg-cyan-200"
                        >
                            <Plus className="h-4 w-4" />
                            Nova
                        </Link>
                    </header>
                    <div className="p-4 lg:p-8">{children}</div>
                </main>
            </div>
        </div>
    );
}
