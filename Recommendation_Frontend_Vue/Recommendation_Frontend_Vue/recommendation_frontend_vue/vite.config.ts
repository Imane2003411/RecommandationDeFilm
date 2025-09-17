import { defineConfig } from 'vite';
import plugin from '@vitejs/plugin-vue';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [plugin()],
    resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
      host: '0.0.0.0',
        port: 64110,
         fs: {
      allow: [
        // Autoriser l'accès au dossier du projet
        'C:/Users/PC/Desktop/Recommandation_film_propre/Recommendation_Frontend_Vue',
        // Autoriser l'accès au dossier node_modules
        'CC:/Users/PC/Desktop/Recommandation_film_propre/Recommendation_Frontend_Vue/Recommendation_Frontend_Vue/node_modules',
      ],
    },
    }
})
