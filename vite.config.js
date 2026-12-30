import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import sitemap from 'vite-plugin-sitemap'

export default defineConfig({
  ssr: {
    noExternal: ['react-router', 'react-router-dom', 'framer-motion', '@phosphor-icons/react'],
  },
  plugins: [
    react(),
    sitemap({
      hostname: 'https://www.mobashirali.in',
      dynamicRoutes: [
        '/services',
        '/portfolio',
        '/portfolio/rentdivider-case-study',
        '/about',
        '/faq',
        '/privacy-policy',
        '/terms',
        '/contact',
      ],
      generateRobotsTxt: false,
      readable: true,
      priority: {
        '/': 1.0,
        '/services': 0.9,
        '/portfolio': 0.9,
        '/portfolio/rentdivider-case-study': 0.8,
        '/about': 0.8,
        '/contact': 0.8,
        '/faq': 0.7,
        '/privacy-policy': 0.3,
        '/terms': 0.3,
      },
      changefreq: {
        '/': 'weekly',
        '/services': 'weekly',
        '/portfolio': 'weekly',
        '/portfolio/rentdivider-case-study': 'monthly',
        '/about': 'monthly',
        '/contact': 'monthly',
        '/faq': 'monthly',
        '/privacy-policy': 'yearly',
        '/terms': 'yearly',
      },
    }),
  ],
})
