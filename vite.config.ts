import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Relative base keeps both pages working beneath /mirror-studio/ and custom domains.
export default defineConfig({
    base: './',
    publicDir: 'public',
    build: {
        outDir: 'dist',
        emptyOutDir: true,
        rollupOptions: {
            input: {
                home: resolve(import.meta.dirname, 'index.html'),
                wiki: resolve(import.meta.dirname, 'wiki.html'),
            },
        },
    },
});
