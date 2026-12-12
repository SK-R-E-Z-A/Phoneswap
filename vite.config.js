import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        browse: resolve(__dirname, 'browse.html'),
        listing: resolve(__dirname, 'listing.html'),
        'list-device': resolve(__dirname, 'list-device.html'),
        'swap-simulator': resolve(__dirname, 'swap-simulator.html'),
      },
    },
  },
});
