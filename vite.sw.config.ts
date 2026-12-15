import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { config } from './project.config';

export default defineConfig({
    build: {
        outDir: config.OUTPUT_DIR,
        emptyOutDir: false,
        sourcemap: true,
        lib: {
            entry: resolve(process.cwd(), 'src/frontend/sw.ts'),
            formats: ['iife'],
            name: 'ServiceWorker',
            fileName: () => 'sw.js',
        },
        rollupOptions: {
            output: {
                inlineDynamicImports: true,
            },
        },
    },
});
