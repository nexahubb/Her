import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';
import {viteSingleFile} from 'vite-plugin-singlefile';

export default defineConfig(() => {
  const isPortable = process.env.BUILD_PORTABLE === 'true';

  return {
    base: isPortable ? './' : '/',
    plugins: isPortable
      ? [react(), tailwindcss()]
      : [
          react(),
          tailwindcss(),
          viteSingleFile({removeViteModuleLoader: true}),
        ],
    build: isPortable
      ? {
          outDir: 'my-love-website',
          emptyOutDir: true,
          copyPublicDir: false,
          assetsInlineLimit: 0,
          cssCodeSplit: false,
          rollupOptions: {
            output: {
              entryFileNames: 'js/[name]-[hash].js',
              chunkFileNames: 'js/[name]-[hash].js',
              assetFileNames: (assetInfo) => {
                const name = assetInfo.names?.[0] ?? assetInfo.name ?? '';
                if (name.endsWith('.css')) {
                  return 'css/[name]-[hash][extname]';
                }
                if (/\.(woff2?|ttf|otf|eot)$/i.test(name)) {
                  return 'assets/fonts/[name]-[hash][extname]';
                }
                if (/\.(mp4|webm|mov)$/i.test(name)) {
                  return 'assets/videos/[name]-[hash][extname]';
                }
                if (/\.(m4a|mp3|wav|ogg)$/i.test(name)) {
                  return 'assets/audio/[name]-[hash][extname]';
                }
                if (/\.(jpe?g|png|webp|gif|svg|ico)$/i.test(name)) {
                  return 'assets/images/[name]-[hash][extname]';
                }
                return 'assets/[name]-[hash][extname]';
              },
            },
          },
        }
      : {
          copyPublicDir: false,
          assetsInlineLimit: 100_000_000,
          cssCodeSplit: false,
        },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
