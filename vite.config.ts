import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import prerender from '@prerenderer/rollup-plugin'
import JSDOMRenderer from '@prerenderer/renderer-jsdom'

const ADSENSE_SNIPPET =
  '    <!-- Google AdSense -->\n    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1388320601091557" crossorigin="anonymous"></script>\n';

const adsenseAfterPrerender = () => ({
  name: 'adsense-after-prerender',
  apply: 'build' as const,
  transformIndexHtml: {
    order: 'pre' as const,
    handler(html: string) {
      return html.replace(
        /\s*(?:<!--\s*Google AdSense\s*-->\s*)?<script[\s\S]*?pagead2\.googlesyndication\.com[\s\S]*?<\/script>\s*/gi,
        '\n',
      );
    },
  },
  generateBundle: {
    order: 'post' as const,
    handler(_: unknown, bundle: Record<string, { type: string; source?: string | Uint8Array }>) {
      for (const [fileName, asset] of Object.entries(bundle)) {
        if (!fileName.endsWith('.html') || asset.type !== 'asset' || typeof asset.source !== 'string') continue;
        if (!asset.source.includes('pagead2.googlesyndication.com')) {
          asset.source = asset.source.replace('</head>', `${ADSENSE_SNIPPET}</head>`);
        }
      }
    },
  },
});

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    prerender({
      routes: [
        '/',
        '/about',
        '/contact-us',
        '/terms-and-conditions',
        '/refunds-and-cancellations',
        '/privacy-policy',
        '/cbse-question-bank',
        '/bihar-board-question-bank',
        '/class-10-question-bank',
        '/10th-question-bank-2027',
        '/class-12-question-bank',
        '/12th-question-bank-2027',
        '/10th-model-paper-2027',
        '/12th-model-paper-2027',
        '/blog/bihar-board-class-12-previous-year-questions',
        '/blog/cbse-class-10-most-repeated-questions',
        '/choose-plan'
      ],
      renderer: new JSDOMRenderer({
        renderAfterTime: 1000,
        maxConcurrentRoutes: 4
      }),
      server: {
        port: 5173
      }
    }),
    adsenseAfterPrerender(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  server: {
    host: true, // listen on LAN so phone / Wi‑Fi can open the site
    port: Number(process.env.VITE_DEV_PORT || process.env.PORT) || 5173,
    strictPort: false,
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
