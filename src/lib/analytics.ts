// Visitor statistics with GoatCounter (https://www.goatcounter.com).
// GoatCounter uses no cookies and stores no personal data, so the site needs no cookie banner.
// The dashboard is at https://<code>.goatcounter.com. To turn counting off, set the code to ''.
export const goatcounterCode = 'tenrm-lab';

type GoatCounter = { count?: (vars: { path: string; referrer?: string }) => void };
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
