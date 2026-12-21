/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// GitHub Pages serverar appen under /<reponamn>/. Sätt VITE_BASE vid bygge (görs av workflowen).
const base = process.env.VITE_BASE ?? '/'

export default defineConfig({
  base,
  define: { __APP_VERSION__: JSON.stringify(new Date().toISOString().slice(0, 10)) },
  plugins: [
    react(),
    // NO_PWA=1 bygger utan service worker (t.ex. för förhandsvisning som vanlig webbsida).
    process.env.NO_PWA ? null : VitePWA({
      registerType: 'autoUpdate',
      // Registreras i main.tsx, som söker efter uppdateringar och laddar om automatiskt.
      injectRegister: false,
      includeAssets: ['favicon.svg', 'apple-touch-icon.png', 'figurer/*'],
      manifest: {
        name: 'Analys 2 – studiecoach',
        short_name: 'Analys 2',
        description: 'Personlig studiecoach för Matematisk analys 2 (A242TG, HB) HT2026',
        lang: 'sv',
        theme_color: '#1f4e79',
        background_color: '#0f1720',
        display: 'standalone',
        start_url: base,
        scope: base,
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,woff2,ico,webmanifest}'],
        // Föreläsningsbilderna (~20 MB) förcachas inte: då blir varje uppdatering liten
        // och hinner installeras. De sparas i stället när de visas första gången.
        globIgnores: ['forelasningar/**'],
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.includes('/forelasningar/'),
            handler: 'CacheFirst',
            options: { cacheName: 'forelasningar', expiration: { maxEntries: 400 } },
          },
        ],
        navigateFallback: 'index.html',
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      },
    }),
  ],
  build: { chunkSizeWarningLimit: 900 },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
