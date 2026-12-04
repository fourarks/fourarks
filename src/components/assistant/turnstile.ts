/**
 * Cloudflare Turnstile: proves the visitor is a person before their first AI question.
 * Usually invisible; `box` shows a checkbox only when Cloudflare wants one.
 * Resolves to '' when it isn't set up or fails, and the server then decides.
 */
interface Turnstile {
  render(el: HTMLElement, o: Record<string, unknown>): string;
  remove(id: string): void;
}
const api = () => (window as unknown as { turnstile?: Turnstile }).turnstile;
let loading: Promise<void> | null = null;

const load = () =>
  (loading ??= new Promise<void>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      loading = null;
      s.remove();
      reject(new Error('turnstile'));
    };
    document.head.appendChild(s);
  }));

export async function proveHuman(box: HTMLElement | null): Promise<string> {
  const sitekey = import.meta.env.VITE_TURNSTILE_SITE_KEY;
  if (!sitekey || !box) return '';
  try {
    await load();
    const t = api();
    if (!t) return '';
    return await new Promise<string>((resolve) => {
      let id = '';
      const done = (token: string) => {
        clearTimeout(timer);
        resolve(token);
        setTimeout(() => id && t.remove(id), 0);
      };
      const timer = setTimeout(() => done(''), 60_000);
      id = t.render(box, {
        sitekey,
        action: 'assistant',
        appearance: 'interaction-only',
        size: 'flexible',
        callback: done,
        'error-callback': () => (done(''), true),
        'timeout-callback': () => done(''),
      });
    });
  } catch {
    return '';
  }
}
