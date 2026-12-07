import { defineConfig, transformWithEsbuild } from 'vite';

// Cho phép viết JSX trong file .js giống cấu trúc của đề bài.
export default defineConfig({
  plugins: [
    {
      name: 'jsx-in-js',
      enforce: 'pre',
      async transform(code, id) {
        const path = id.replace(/\\/g, '/');
        if (path.includes('/src/') && path.endsWith('.js')) {
          return transformWithEsbuild(code, id, { loader: 'jsx', jsx: 'automatic' });
        }
      },
    },
  ],
  optimizeDeps: {
    esbuildOptions: {
      loader: { '.js': 'jsx' },
    },
  },
});
