import rjsPlugin from '@rjs-dev/vite-plugin';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [
        rjsPlugin({
            views: './views/*.html',
        }),
    ],
    resolve: {
        alias: {
            '@': path.resolve(import.meta.dirname, '.'),
        },
    },
});