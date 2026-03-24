import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { VitePWA } from 'vite-plugin-pwa';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(), 
    mode === "development" && componentTagger(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'robots.txt'],
      manifest: {
        name: 'עמותת משעול החיים 580767721',
        short_name: 'משעול החיים',
        description: 'מערכת התומכת ומלווה חולים הנוטים למות ובני משפחתם',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#1aa3b4',
        icons: [
          {
            src: `/icons/icon-192x192.png?v=${Date.now()}`,
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: `/icons/icon-512x512.png?v=${Date.now()}`,
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024, // 4MB
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/[^/]+\/(my-wish|submit-forms|donate|contact|staff|admin).*$/,
            handler: 'NetworkFirst',
            options: { 
              cacheName: 'pages-cache-v3',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 // 1 hour instead of 24
              },
              networkTimeoutSeconds: 3
            }
          },
          {
            urlPattern: /\.(?:js|css)$/,
            handler: 'StaleWhileRevalidate',
            options: { 
              cacheName: 'code-cache-v3',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 24 * 60 * 60 // 24 hours
              }
            }
          },
          {
            urlPattern: /\.(?:png|svg|jpg|jpeg|gif|woff2?)$/,
            handler: 'CacheFirst',
            options: { 
              cacheName: 'assets-cache-v3',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 7 * 24 * 60 * 60 // 7 days
              }
            }
          },
          {
            urlPattern: /^https:\/\/[^/]+\/api/,
            handler: 'NetworkFirst',
            options: { 
              cacheName: 'api-cache-v3',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 // 1 minute
              },
              networkTimeoutSeconds: 3
            }
          }
        ]
      }
    })
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
