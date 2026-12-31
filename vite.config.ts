import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/joey/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg'],
      manifest: {
        name: 'Joey! Ready for Foundation',
        short_name: 'Joey!',
        description: 'Free numeracy and literacy play for children starting Foundation (Prep) in Victoria, with guides for parents.',
        theme_color: '#ff8c42',
        background_color: '#fff8e6',
        display: 'standalone',
        icons: [
          { src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,webp,woff,woff2,ttf}'], navigateFallbackDenylist: [/\/voice\//], maximumFileSizeToCacheInBytes: 4 * 1024 * 1024 },
    }),
  ],
})
