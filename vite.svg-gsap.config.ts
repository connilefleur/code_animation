import {defineConfig} from 'vite';
import path from 'node:path';

export default defineConfig({
  root: path.resolve(__dirname, 'svg-gsap'),
  server: {
    host: '0.0.0.0',
    port: 9011,
    strictPort: true,
  },
  build: {
    outDir: path.resolve(__dirname, 'dist/svg-gsap'),
    emptyOutDir: false,
  },
});
