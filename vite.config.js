import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        user: resolve(import.meta.dirname, 'user.html'),
        'sign-in-google': resolve(import.meta.dirname, 'sign-in-google.html'),
        todo: resolve(import.meta.dirname, 'TODO.html'),
      },
    },
  },
});

