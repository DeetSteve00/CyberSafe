import { defineConfig } from 'vite';

// React JSX funciona sin instalar plugins adicionales.
export default defineConfig({
  esbuild: { jsx: 'automatic' },
});
