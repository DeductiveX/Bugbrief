import '../css/app.css';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import type { ComponentType } from 'react';
import { createRoot } from 'react-dom/client';

type InertiaPageModule = {
    default: ComponentType<Record<string, unknown>>;
};

createInertiaApp({
    title: (title) => (title ? `${title} - BugBrief AI` : 'BugBrief AI'),
    resolve: async (name) => {
        const page = (await resolvePageComponent(
            `./Pages/${name}.tsx`,
            import.meta.glob('./Pages/**/*.tsx'),
        )) as InertiaPageModule;

        return page.default;
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: {
        color: '#58d7ff',
    },
});
