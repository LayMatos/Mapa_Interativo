import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      leaflet: path.resolve(__dirname, './node_modules/leaflet'),
      'react-leaflet': path.resolve(__dirname, './node_modules/react-leaflet'),
      'esri-leaflet': path.resolve(__dirname, './node_modules/esri-leaflet'),
    },
    dedupe: ['leaflet', 'react', 'react-dom'],
  },
  optimizeDeps: {
    include: ['leaflet', 'react-leaflet', 'esri-leaflet'],
  },
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: 'build',
    sourcemap: true,
  },
});
