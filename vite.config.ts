import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tagger from "@dhiwise/component-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
  build: {
    outDir: "build",
  },
  plugins: [react(), tagger()],
  resolve: {
    alias: {
      '@': '/src',
      '@components': '/src/components',
      '@pages': '/src/pages',
      '@assets': '/src/assets',
      '@constants': '/src/constants',
      '@styles': '/src/styles',
    },
  },
  server: {
    port: 4000,
    host: "0.0.0.0",  // Allows external access
    strictPort: true,
    allowedHosts: ['caetis.rubicr.ai'],  // Add allowed host
  },
    define: {
      'import.meta.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY': JSON.stringify(
        env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
      ),
    },
  };
});
