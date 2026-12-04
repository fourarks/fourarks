/** Finds the site sections that match a question. No AI involved, so it also works when the AI is off. */
import { SECTIONS, type Section } from './knowledge.js';

const STOP = new Set(
  'a an and are as at be by can do does for from get give have how i in is it me my need of on or our please so tell that the there this to us want we what when where which who will with you your hai kya ka ki ke ko se mujhe chahiye about more any'.split(' ')
);

const words = (s: string) =>
  (s.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []).filter((w) => w.length > 1 && !STOP.has(w)).map((w) => (w.length > 3 ? w.replace(/s$/, '') : w));

const index = SECTIONS.map((s) => ({
  section: s,
  strong: new Set(words(`${s.label} ${s.words} ${s.path}`)),
  weak: new Set(words(s.text)),
}));

export function findSections(query: string, max = 2): Section[] {
  const q = [...new Set(words(query))];
  return index
    .map((e) => ({ s: e.section, score: q.reduce((n, w) => n + (e.strong.has(w) ? 4 : e.weak.has(w) ? 1 : 0), 0) }))
    .filter((r) => r.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, max)
    .map((r) => r.s);
}
