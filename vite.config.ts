import path from "path";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** Runs api/chat.ts during `npm run dev`, as Vercel does on the live site. Reads keys from .env.local. */
const localApi = (): Plugin => ({
  name: 'local-api',
  apply: 'serve',
  configureServer(server) {
    const env = loadEnv(server.config.mode, process.cwd(), '');
    for (const k of ['GROQ_API_KEY', 'TURNSTILE_SECRET_KEY']) if (env[k]) process.env[k] = env[k];
    server.middlewares.use('/api/chat', async (req, res) => {
      const chunks: Buffer[] = [];
      for await (const c of req) chunks.push(c as Buffer);
      const { POST } = await server.ssrLoadModule('/api/chat.ts');
      const out: Response = await POST(
        new Request('http://localhost/api/chat', {
          method: req.method,
          headers: Object.entries(req.headers).filter((h): h is [string, string] => typeof h[1] === 'string'),
          body: req.method === 'GET' || req.method === 'HEAD' ? undefined : Buffer.concat(chunks),
        })
      );
      res.writeHead(out.status, Object.fromEntries(out.headers));
      res.end(await out.text());
    });
  },
});

/**
 * The Turnstile site key is public, so the browser code needs it. Vercel won't save a VITE_ name
 * as a secret, so it is stored as TURNSTILE_SITE_KEY. Site keys are 24 characters and secret keys
 * are 35: anything that isn't site-key sized is left out, so swapped values can't leak the secret.
 */
const siteKey = (mode: string) => {
  const env = loadEnv(mode, process.cwd(), '');
  const key = (env.VITE_TURNSTILE_SITE_KEY || env.TURNSTILE_SITE_KEY || '').trim();
  if (/^\dx[\w-]{20,26}$/.test(key)) return key;
  console.warn(key ? 'Assistant: TURNSTILE_SITE_KEY is not a site key. Was it swapped with the secret key?' : 'Assistant: no TURNSTILE_SITE_KEY, AI answers will be off.');
  return '';
};

export default defineConfig(({ mode }) => ({
  define: { 'import.meta.env.VITE_TURNSTILE_SITE_KEY': JSON.stringify(siteKey(mode)) },
  plugins: [react(), tailwindcss(), localApi()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 3000,
    open: true
  },
  build: {
    target: 'esnext',
    manifest: true // used by scripts/prerender.mjs to preload each page's own chunk
  },
  ssr: {
    // Bundled into the prerender build: these packages use import styles plain Node can't load.
    noExternal: []
  }
}));
