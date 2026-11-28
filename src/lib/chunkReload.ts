import { lazy, type ComponentType } from 'react';

/**
 * After a new deploy, a tab that was opened earlier still references the old
 * page chunks (e.g. RolePage-<oldhash>.js), which no longer exist on the server.
 * Clicking a link then fails to load that chunk. Instead of showing an error,
 * reload once: the URL already points at the new page, so the reload opens it
 * with the fresh files. A short guard prevents reload loops if a chunk is
 * genuinely broken.
 */
const KEY = 'fa-chunk-reload-at';
const GUARD_MS = 15000;

export function isChunkLoadError(err: unknown): boolean {
  const msg = String((err as { message?: string })?.message || err || '');
  return /dynamically imported module|Importing a module script failed|error loading dynamically imported module|Failed to fetch|ChunkLoadError|Loading chunk .* failed|Unable to preload CSS/i.test(msg);
}

/** Reloads the page unless we already did so in the last few seconds. Returns true if reloading. */
export function reloadOnce(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const last = Number(sessionStorage.getItem(KEY) || 0);
    if (last && Date.now() - last < GUARD_MS) return false;
    sessionStorage.setItem(KEY, String(Date.now()));
  } catch {
    // storage blocked: still reload once per page life
    if ((window as unknown as { __faReloaded?: boolean }).__faReloaded) return false;
    (window as unknown as { __faReloaded?: boolean }).__faReloaded = true;
  }
  window.location.reload();
  return true;
}

const pageFactories: (() => Promise<unknown>)[] = [];

/**
 * Downloads every page's script in the background once the browser is idle, so
 * the first click on any link opens the page instantly instead of waiting for its
 * chunk (~56 kB gzipped for all pages). Skipped on data-saver / 2G connections.
 */
export function prefetchPages() {
  if (typeof window === 'undefined') return;
  const conn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType || '')) return;
  const run = () => pageFactories.forEach((f) => f().catch(() => {}));
  const idle = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
  if (idle) idle(run, { timeout: 4000 });
  else setTimeout(run, 2500);
}

/** React.lazy that reloads the page (once) when the page's chunk can't be loaded. */
export function lazyPage<T extends ComponentType<any>>(factory: () => Promise<{ default: T }>) {
  pageFactories.push(factory);
  return lazy(() =>
    factory()
      .then((m) => {
        // Vite's preload-error handler may resolve with undefined after we start a reload.
        if (!m) return new Promise<{ default: T }>(() => {});
        return m;
      })
      .catch((err) => {
        if (isChunkLoadError(err) && reloadOnce()) return new Promise<{ default: T }>(() => {});
        throw err;
      })
  );
}

/** Vite fires this when a chunk (or its CSS/preloads) fails to load. */
export function installChunkReloadHandler() {
  if (typeof window === 'undefined') return;
  window.addEventListener('vite:preloadError', (event) => {
    if (reloadOnce()) event.preventDefault();
  });
}
