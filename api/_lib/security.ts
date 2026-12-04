/** Request checks for the assistant endpoint. Nothing here talks to the AI. */
import { createHmac, timingSafeEqual } from 'node:crypto';
import { BlockList, isIP } from 'node:net';

/* ── Signed chat state: the browser carries the history, but can't edit it ── */
export interface Turn { role: 'user' | 'assistant'; content: string }
export interface ChatState { sid: string; exp: number; turns: Turn[] }

const mac = (body: string, secret: string) => createHmac('sha256', secret).update(body).digest();

export function signState(state: ChatState, secret: string): string {
  const body = Buffer.from(JSON.stringify(state)).toString('base64url');
  return `${body}.${mac(body, secret).toString('base64url')}`;
}

export function readState(token: unknown, secret: string, now = Date.now()): ChatState | null {
  if (typeof token !== 'string') return null;
  const [body, sig, extra] = token.split('.');
  if (!body || !sig || extra !== undefined) return null;
  const given = Buffer.from(sig, 'base64url');
  const want = mac(body, secret);
  if (given.length !== want.length || !timingSafeEqual(given, want)) return null;
  const state = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as ChatState;
  return state.exp > now ? state : null;
}

/* ── Personal details are masked before text reaches the AI ── */
export const maskPersonal = (s: string) =>
  s
    .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, '[email]')
    .replace(/\+?\d(?:[\s().-]*\d){7,}/g, '[number]');

/* ── Visitor address ──
 * Cloudflare sits in front of Vercel, so Vercel reports Cloudflare's address. The visitor's
 * own address is in cf-connecting-ip, which anyone could fake by calling Vercel directly,
 * so it is trusted only when the request really came from Cloudflare.
 * Ranges: https://www.cloudflare.com/ips/
 */
const cloudflare = new BlockList();
for (const r of '173.245.48.0/20 103.21.244.0/22 103.22.200.0/22 103.31.4.0/22 141.101.64.0/18 108.162.192.0/18 190.93.240.0/20 188.114.96.0/20 197.234.240.0/22 198.41.128.0/17 162.158.0.0/15 104.16.0.0/13 104.24.0.0/14 172.64.0.0/13 131.0.72.0/22'.split(' ')) {
  const [net, bits] = r.split('/');
  cloudflare.addSubnet(net, Number(bits), 'ipv4');
}
for (const r of '2400:cb00::/32 2606:4700::/32 2803:f800::/32 2405:b500::/32 2405:8100::/32 2a06:98c0::/29 2c0f:f248::/32'.split(' ')) {
  const [net, bits] = r.split('/');
  cloudflare.addSubnet(net, Number(bits), 'ipv6');
}

/** One IPv6 customer usually owns a whole /64, so count that as one visitor. */
function visitorKey(ip: string): string {
  if (isIP(ip) !== 6) return ip;
  const [head, tail = ''] = ip.split('::');
  const h = head ? head.split(':') : [];
  const t = tail ? tail.split(':') : [];
  const full = ip.includes('::') ? [...h, ...Array(Math.max(0, 8 - h.length - t.length)).fill('0'), ...t] : h;
  return full.slice(0, 4).map((x) => parseInt(x || '0', 16).toString(16)).join(':');
}

export function clientIp(headers: Headers): string {
  const peer = (headers.get('x-real-ip') || '').trim();
  const family = isIP(peer);
  if (!family) return 'unknown';
  const forwarded = (headers.get('cf-connecting-ip') || '').trim();
  const viaCloudflare = cloudflare.check(peer, family === 6 ? 'ipv6' : 'ipv4');
  return visitorKey(viaCloudflare && isIP(forwarded) ? forwarded : peer);
}

/* ── Only our own pages may call the endpoint ── */
export function allowedHosts(env: Record<string, string | undefined>): string[] {
  const hosts = ['www.fourarks.live', 'fourarks.live'];
  if (env.VERCEL_ENV !== 'production') {
    for (const h of [env.VERCEL_URL, env.VERCEL_BRANCH_URL]) if (h) hosts.push(h);
    if (!env.VERCEL) hosts.push('localhost', '127.0.0.1');
  }
  return hosts;
}

export function originAllowed(origin: string | null, hosts: string[]): boolean {
  try {
    const u = new URL(origin || '');
    const local = u.hostname === 'localhost' || u.hostname === '127.0.0.1';
    return hosts.includes(u.hostname) && (u.protocol === 'https:' || local);
  } catch {
    return false;
  }
}
