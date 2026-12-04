/**
 * POST /api/chat — the website assistant. All checks live in _lib/handler.ts.
 *
 * Server settings (Vercel → Settings → Environment Variables; never prefix these with VITE_):
 *   GROQ_API_KEY, TURNSTILE_SECRET_KEY, and KV_REST_API_URL + KV_REST_API_TOKEN (added by Upstash).
 */
import { Redis } from '@upstash/redis';
import { askAi } from './_lib/ai.js';
import { createHandler, type Deps } from './_lib/handler.js';
import { allowedHosts } from './_lib/security.js';

const env = process.env;

let redis: Redis | undefined;
const localCounts = new Map<string, number>(); // only for local testing

const count: Deps['count'] = async (keys) => {
  const url = env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL;
  const token = env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    if (env.VERCEL) throw new Error('No limit store');
    return keys.map(({ key }) => {
      localCounts.set(key, (localCounts.get(key) || 0) + 1);
      return localCounts.get(key)!;
    });
  }
  redis ??= new Redis({ url, token, retry: { retries: 1 }, signal: () => AbortSignal.timeout(3000) });
  const p = redis.multi();
  for (const { key, seconds } of keys) {
    p.incr(`chat:${key}`);
    p.expire(`chat:${key}`, seconds, 'NX');
  }
  const out = await p.exec<number[]>();
  return keys.map((_, i) => {
    const n = Number(out[i * 2]);
    if (!Number.isFinite(n)) throw new Error('Bad count');
    return n;
  });
};

const TEST_SECRET = /^[123]x0+A+$/; // Cloudflare's published test keys

const verifyHuman: Deps['verifyHuman'] = async (token) => {
  const secret = env.TURNSTILE_SECRET_KEY!;
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret, response: token }),
    signal: AbortSignal.timeout(5000),
  });
  const data = (await res.json()) as { success?: boolean; hostname?: string; action?: string; 'error-codes'?: string[] };
  if (!data.success) {
    const codes = data['error-codes'] || [];
    console.error('assistant: bot check refused', codes.join());
    return codes.some((c) => c.endsWith('input-secret')) ? 'secret-key' : codes.includes('timeout-or-duplicate') ? 'expired' : 'rejected';
  }
  if (TEST_SECRET.test(secret)) return env.VERCEL ? 'test-key' : true; // test keys let everyone through, so never on the live site
  if (data.action !== 'assistant') return 'action';
  return allowedHosts(env).includes(data.hostname || '') || 'hostname';
};

const handle = createHandler({ env, count, verifyHuman, ask: (turns, page) => askAi(env.GROQ_API_KEY!, turns, page) });

export function POST(request: Request) {
  return handle(request);
}
