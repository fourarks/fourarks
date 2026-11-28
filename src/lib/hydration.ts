/**
 * Prerendered pages must be visible before JavaScript loads, so hero entrance
 * animations are skipped on the first page load (and on the server) and only
 * play when navigating inside the site.
 */
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

let hydrated = false;

/**
 * Query params are not part of the prerendered HTML (one file per path), so the
 * first client render must ignore them too or hydration fails. This returns empty
 * params on the first render and the real ones right after mount.
 */
/**
 * false in the prerendered HTML and on the first client render, true once React
 * has taken over. Forms disable submit until then so a fast click can't trigger
 * a native browser submit.
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

export function useClientSearchParams(): URLSearchParams {
  const [params] = useSearchParams();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? params : new URLSearchParams();
}

export const markHydrated = () => {
  hydrated = true;
};

/** Returns a framer-motion `initial` value: false on first load, the given state afterwards. */
export const heroInitial = <T,>(state: T): T | false => (hydrated ? state : false);
