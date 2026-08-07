import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  server: {
    port: 3104,
    open: '/hcp-demo.html',
  },
  build: {
    rollupOptions: {
      input: {
        'hcp-demo': resolve(__dirname, 'hcp-demo.html'),
      },
    },
  },
});
