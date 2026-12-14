import { useEffect, useState } from 'react';

// Visitor statistics with GoatCounter (https://www.goatcounter.com).
// GoatCounter uses no cookies and stores no personal data, so the site needs no cookie banner.
// The dashboard is at https://<code>.goatcounter.com. To turn counting off, set the code to ''.
export const goatcounterCode = 'tenrm';

type CountVars = { path: string; referrer?: string; title?: string; event?: boolean; no_session?: boolean };
type GoatCounter = { count?: (vars: CountVars) => void };
declare global {
  interface Window { goatcounter?: GoatCounter }
}

let loading: Promise<void> | undefined;
let previousPage: string | undefined;

function loadScript() {
  loading ??= new Promise((resolve) => {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://gc.zgo.at/count.js';
    script.dataset.goatcounter = `https://${goatcounterCode}.goatcounter.com/count`;
    // The site changes pages without reloading, so pages are counted from countPage below.
    script.dataset.goatcounterSettings = JSON.stringify({ no_onload: true });
    script.onload = () => resolve();
    script.onerror = () => resolve();
    document.head.append(script);
  });
  return loading;
}

/** Count one page view. Ad blockers can block the script; the site works the same either way. */
export function countPage(path: string) {
  if (!goatcounterCode || import.meta.env.DEV) return;
  // After the first page, the visitor came from the previous page of this site, not from
  // the site that first sent them here (which the browser keeps reporting).
  const referrer = previousPage;
  previousPage = window.location.href;
  void loadScript().then(() => window.goatcounter?.count?.(referrer ? { path, referrer } : { path }));
}

/** Count one download. Each file has its own count, and "downloads" counts all of them. */
export function countDownload(file: string, title?: string) {
  if (!goatcounterCode || import.meta.env.DEV) return;
  const name = file.split('/').pop() ?? file;
  void loadScript().then(() => {
    window.goatcounter?.count?.({ path: `download-${name}`, title, event: true, no_session: true });
    window.goatcounter?.count?.({ path: 'downloads', title: 'All downloads', event: true, no_session: true });
  });
}

/** Count one click on a paper link that leads to another website (a journal, Google Scholar…). */
export function countPaperOpen(id: string, title?: string) {
  if (!goatcounterCode || import.meta.env.DEV) return;
  void loadScript().then(() => {
    window.goatcounter?.count?.({ path: `open-${id}`, title, event: true, no_session: true });
    window.goatcounter?.count?.({ path: 'opens', title: 'All paper links opened', event: true, no_session: true });
  });
}

/** The name of a file's download count, for useCounts. */
export const downloadCount = (file: string) => `download-${file.split('/').pop() ?? file}`;

// Counts are read from GoatCounter's public counter, which must be switched on in its settings
// ("Allow adding visitor counts on your website"). GoatCounter refreshes them every few hours.
const counts = new Map<string, Promise<number | null>>();
const counterOff = 'tenrm-counter-off';
const offFor = 10 * 60 * 1000; // After the counter was off, try again 10 minutes later.

const isOff = () => {
  try { return Date.now() - Number(sessionStorage.getItem(counterOff) ?? 0) < offFor; } catch { return false; }
};
const markOff = () => {
  try { sessionStorage.setItem(counterOff, String(Date.now())); } catch { /* Not saved: try again next page. */ }
};

function readCount(name: string): Promise<number | null> {
  // GoatCounter lets browsers reuse an answer for 4 hours, even an error from before the counter
  // was switched on. The hour number makes the browser ask again at least every hour.
  const hour = Math.floor(Date.now() / 3_600_000);
  return fetch(`https://${goatcounterCode}.goatcounter.com/counter/${name}.json?h=${hour}`)
    .then(async (res) => {
      if (res.status === 404) return 0; // Nothing counted yet.
      if (!res.ok) return null;
      const data = (await res.json()) as { count?: string };
      const n = Number((data.count ?? '').replace(/\D/g, ''));
      return Number.isFinite(n) ? n : null;
    })
    .catch(() => null);
}

function fetchCount(name: string): Promise<number | null> {
  let found = counts.get(name);
  if (!found) {
    // Check the site total first. If the counter is switched off (or GoatCounter is down),
    // skip the other counts for the rest of the visit instead of asking for each one.
    found = name === 'TOTAL'
      ? (isOff() ? Promise.resolve(null) : readCount(name).then((n) => {
        if (n === null) markOff();
        return n;
      }))
      : fetchCount('TOTAL').then((total: number | null) => (total === null ? null : readCount(name)));
    counts.set(name, found);
  }
  return found;
}

/** Counts by name: "TOTAL" for all visits and downloads, or a download count name. null = unavailable. */
export function useCounts(names: string[]) {
  const key = names.join('|');
  const [values, setValues] = useState<Record<string, number | null>>({});
  useEffect(() => {
    if (!goatcounterCode) return;
    let live = true;
    const list = key ? key.split('|') : [];
    void Promise.all(list.map(fetchCount)).then((found) => {
      if (live) setValues(Object.fromEntries(list.map((n, i) => [n, found[i]])));
    });
    return () => { live = false; };
  }, [key]);
  return values;
}
