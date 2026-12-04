/**
 * The assistant endpoint, with its outside services passed in so that
 * scripts/test-chat.mjs can test every check without using the AI quota.
 *
 * Nothing private is reachable from here: no sheet, no leads, no database of chats.
 * Any failure falls back to a keyword search of our own pages.
 */
import { createHmac, randomUUID } from 'node:crypto';
import { SECTIONS } from './knowledge.js';
import { findSections } from './search.js';
import { allowedHosts, clientIp, maskPersonal, originAllowed, readState, signState, type ChatState, type Turn } from './security.js';
import type { AiReply } from './ai.js';

export const LIMITS = { chars: 500, perChat: 15, per10min: 10, perDay: 20, siteDay: 300 };
const MAX_BODY = 24_000;
const KEEP_TURNS = 6;
const CHAT_MS = 60 * 60 * 1000;

export interface Deps {
  env: Record<string, string | undefined>;
  /** Adds one to each counter and returns the new totals. Must throw if the store is unavailable. */
  count(keys: { key: string; seconds: number }[]): Promise<number[]>;
  /** true, or a short reason code that is safe to show. */
  verifyHuman(token: string): Promise<true | string>;
  ask(turns: Turn[], page: string): Promise<AiReply>;
}

const json = (status: number, body: unknown) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });

const buttons = (paths: string[]) =>
  paths.flatMap((p) => {
    const s = SECTIONS.find((x) => x.path === p);
    return s ? [{ path: s.path, label: s.label }] : [];
  });

/** Answer without AI: point to the pages that match the question. */
function searchReply(message: string, why: 'offline' | 'limit', code = '', state?: string) {
  const pages = buttons(findSections(message, 3).map((s) => s.path));
  const start = why === 'limit' ? 'You’ve reached the limit for typed answers for now. ' : '';
  const reply = pages.length
    ? `${start}These pages should help. You can also send an enquiry and our team will reply on WhatsApp.`
    : `${start}I can’t answer that one right now. Send an enquiry and our team will reply on WhatsApp.`;
  return json(200, { reply, pages, offerEnquiry: true, mode: why, ...(code ? { code } : {}), ...(state ? { state } : {}) });
}

async function readBody(req: Request): Promise<string | null> {
  if (Number(req.headers.get('content-length') || 0) > MAX_BODY) return null;
  const reader = req.body?.getReader();
  if (!reader) return '';
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks).toString('utf8');
}

export function createHandler({ env, count, verifyHuman, ask }: Deps) {
  const hosts = allowedHosts(env);

  return async function handle(req: Request): Promise<Response> {
    try {
      if (req.method !== 'POST') return json(405, { error: 'method' });
      if (!originAllowed(req.headers.get('origin'), hosts)) return json(403, { error: 'origin' });
      if (!(req.headers.get('content-type') || '').startsWith('application/json')) return json(415, { error: 'type' });

      const raw = await readBody(req);
      if (raw === null) return json(413, { error: 'size' });
      let body: Record<string, unknown>;
      try {
        body = JSON.parse(raw);
      } catch {
        return json(400, { error: 'invalid' });
      }
      const message = typeof body?.message === 'string' ? body.message.trim() : '';
      if (!message || message.length > LIMITS.chars) return json(400, { error: 'message' });
      const page = typeof body.page === 'string' ? body.page.slice(0, 100) : '';

      // Not fully set up: never run the AI with a protection missing.
      const key = env.GROQ_API_KEY;
      const human = env.TURNSTILE_SECRET_KEY;
      if (!key || !human) return searchReply(message, 'offline', 'setup');
      const secret = createHmac('sha256', key).update(`chat-state:${human}`).digest('hex');

      const ip = clientIp(req.headers);
      const who = createHmac('sha256', secret).update(ip).digest('base64url').slice(0, 22); // address is never stored

      let state: ChatState | null = readState(body.state, secret);
      try {
        const [burst] = await count([{ key: `m:${who}`, seconds: 600 }]);
        if (burst > LIMITS.per10min) return searchReply(message, 'limit');

        if (!state) {
          const token = typeof body.human === 'string' ? body.human.slice(0, 2048) : '';
          const person = token ? await verifyHuman(token) : 'missing';
          if (person !== true) return json(401, { error: 'human', code: person });
          state = { sid: randomUUID(), exp: Date.now() + CHAT_MS, turns: [] };
        }

        const [chat, day] = await count([
          { key: `c:${state.sid}`, seconds: CHAT_MS / 1000 },
          { key: `d:${who}`, seconds: 86400 },
        ]);
        if (chat > LIMITS.perChat || day > LIMITS.perDay) return searchReply(message, 'limit');
        // Counted last, so a visitor who is already over their own limit can't use up everyone's.
        const [site] = await count([{ key: `s:${new Date().toISOString().slice(0, 10)}`, seconds: 86400 }]);
        if (site > LIMITS.siteDay) return searchReply(message, 'offline', 'site-limit');
      } catch (err) {
        console.error('assistant: protection unavailable', (err as Error)?.name);
        return searchReply(message, 'offline', 'checks');
      }

      const turns: Turn[] = [...state.turns, { role: 'user', content: maskPersonal(message) }];
      let answer: AiReply;
      try {
        answer = await ask(turns, page);
      } catch (err) {
        const status = Number((err as { status?: number })?.status) || 0; // number only, never the message
        console.error('assistant: AI unavailable', status || (err as Error)?.name);
        return searchReply(message, 'offline', `ai-${status}`, signState(state, secret));
      }
      const next: ChatState = { ...state, turns: [...turns, { role: 'assistant' as const, content: answer.reply }].slice(-KEEP_TURNS) };
      return json(200, { reply: answer.reply, pages: buttons(answer.pages), offerEnquiry: answer.offerEnquiry, mode: 'ai', state: signState(next, secret) });
    } catch (err) {
      console.error('assistant: unexpected', (err as Error)?.name);
      return json(500, { error: 'server' });
    }
  };
}
