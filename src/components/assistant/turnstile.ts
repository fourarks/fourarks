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

/** Why the last check gave no token, shown to visitors as a short code so problems can be reported. */
export let lastProblem = '';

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

export async function proveHuman(box: HTMLElement | null, onCheckbox: (shown: boolean) => void): Promise<string> {
  const sitekey = import.meta.env.VITE_TURNSTILE_SITE_KEY;
  lastProblem = sitekey ? '' : 'no-site-key';
  if (!sitekey || !box) return '';
  try {
    await load();
    const t = api();
    if (!t) return ((lastProblem = 'no-script'), '');
    return await new Promise<string>((resolve) => {
      let id = '';
      let errors = 0;
      const done = (token: string) => {
        clearTimeout(timer);
        onCheckbox(false);
        resolve(token);
        setTimeout(() => id && t.remove(id), 0);
      };
      const timer = setTimeout(() => ((lastProblem = 'no-tick'), done('')), 120_000);
      id = t.render(box, {
        sitekey,
        action: 'assistant',
        appearance: 'interaction-only',
        size: 'flexible',
        theme: 'light',
        'before-interactive-callback': () => onCheckbox(true),
        callback: done,
        // Cloudflare retries by itself, so one error isn't the end. 110xxx and 400xxx are setup errors that can't recover.
        'error-callback': (code: string) => {
          console.warn('Assistant bot check error', code);
          lastProblem = `cf-${String(code).slice(0, 12)}`;
          if (++errors >= 3 || /^(110|400)/.test(String(code))) done('');
          return true;
        },
        'timeout-callback': () => ((lastProblem = 'cf-timeout'), done('')),
      });
    });
  } catch {
    lastProblem = 'no-script';
    return '';
  }
}
