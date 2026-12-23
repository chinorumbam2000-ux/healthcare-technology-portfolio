/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/*
 * Relative asset URLs ("./assets/…"), so the same build works wherever GitHub
 * Pages serves it: from a user site at the domain root, or from a project
 * repository's sub-path. The repository name is not decided yet.
 */
export default defineConfig({
  base: './',
  plugins: [react()],
  /*
   * Four pages, each its own HTML file: the portfolio homepage, and one page
   * per featured project. They share one stylesheet and the React chunk.
   */
  build: {
    rollupOptions: {
      input: {
        home: 'index.html',
        signal: 'signal/index.html',
        resolvedesk: 'resolvedesk/index.html',
        hanalyze: 'h-analyze/index.html',
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
  },
});
