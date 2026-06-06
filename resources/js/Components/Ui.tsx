import type { PropsWithChildren } from 'react';
import { cn } from '../lib/utils';

export function PageTitle({ title, subtitle }: { title: string; subtitle: string }) {
    return (
        <div className="mb-6">
            <h1 className="text-2xl font-semibold tracking-normal text-white md:text-3xl">{title}</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-500">{subtitle}</p>
        </div>
    );
}

export function Panel({ children, className }: PropsWithChildren<{ className?: string }>) {
    return <section className={cn('glass-panel rounded-lg p-5', className)}>{children}</section>;
}

export function SeverityBadge({ severity }: { severity: string }) {
    const styles: Record<string, string> = {
        baixa: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200',
        media: 'border-cyan-300/30 bg-cyan-300/10 text-cyan-100',
        alta: 'border-amber-300/30 bg-amber-300/10 text-amber-100',
        critica: 'border-rose-400/30 bg-rose-400/10 text-rose-100',
    };

    return (
        <span className={cn('rounded-full border px-2.5 py-1 text-xs font-medium capitalize', styles[severity] ?? styles.media)}>
            {severity}
        </span>
    );
}

export function EmptyState({ title, text }: { title: string; text: string }) {
    return (
        <div className="rounded-lg border border-dashed border-white/15 px-6 py-12 text-center">
            <p className="text-sm font-medium text-zinc-200">{title}</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-zinc-500">{text}</p>
        </div>
    );
}
