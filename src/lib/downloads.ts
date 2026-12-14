// The download form on the Dissemination page.
// Visitors give their name, email and organisation once; each download then adds a row to the
// lab's private Google Sheet. See Part 7 of docs/EDITING_GUIDE.md to set up the Sheet.
import type { Bi } from './lang';

/**
 * The web app address from Google Apps Script (it ends in /exec).
 * While this is empty, the form is not shown and files download straight away.
 */
export const downloadFormUrl = 'https://script.google.com/macros/s/AKfycbw_C-mYHv8fvxHwjSVy20gwY_GAs9AeIOYpMJFbjKNP6XEtkIUY6QPzIFyTUAMhKBxMdg/exec';

/** Who visitors email to see or delete their details. */
export const privacyContact = 'pongchai.d@chula.ac.th';

/** How long the lab keeps the details. Change the Sheet's clean-up rule too if you change this. */
export const keepYears = 2;

export const orgTypes: { id: string; label: Bi }[] = [
  { id: 'university', label: { en: 'University or research institute', th: 'มหาวิทยาลัยหรือสถาบันวิจัย' } },
  { id: 'school', label: { en: 'School', th: 'โรงเรียน' } },
  { id: 'government', label: { en: 'Government or public sector', th: 'หน่วยงานรัฐหรือรัฐวิสาหกิจ' } },
  { id: 'private', label: { en: 'Private company', th: 'บริษัทเอกชน' } },
  { id: 'ngo', label: { en: 'NGO or non-profit', th: 'องค์กรพัฒนาเอกชนหรือองค์กรไม่แสวงหากำไร' } },
  { id: 'community', label: { en: 'Community or farmer group', th: 'ชุมชนหรือกลุ่มเกษตรกร' } },
  { id: 'independent', label: { en: 'Independent', th: 'บุคคลทั่วไป' } },
  { id: 'other', label: { en: 'Other', th: 'อื่น ๆ' } },
];

export const purposes: { id: string; label: Bi }[] = [
  { id: 'research', label: { en: 'Research', th: 'การวิจัย' } },
  { id: 'teaching', label: { en: 'Teaching or learning', th: 'การเรียนการสอน' } },
  { id: 'policy', label: { en: 'Policy or planning', th: 'นโยบายหรือการวางแผน' } },
  { id: 'other', label: { en: 'Other', th: 'อื่น ๆ' } },
];

export interface Downloader {
  name: string;
  email: string;
  organisation: string;
  orgType: string;
  purpose: string;
  contactOk: boolean;
}

const storageKey = 'tenrm-downloader';

/** The details this browser gave before, if any. */
export function savedDownloader(): Downloader | null {
  try {
    const d = JSON.parse(localStorage.getItem(storageKey) ?? 'null') as Downloader | null;
    return d?.name && d.email ? d : null;
  } catch {
    return null;
  }
}

export function saveDownloader(d: Downloader) {
  try { localStorage.setItem(storageKey, JSON.stringify(d)); } catch { /* Private browsing: ask again next time. */ }
}

export function forgetDownloader() {
  try { localStorage.removeItem(storageKey); } catch { /* Nothing saved. */ }
}

/** Add one row to the Sheet. Sent in the background, so the download never waits for it. */
export function logDownload(d: Downloader, file: string, title: string, lang: string) {
  if (!downloadFormUrl) return;
  const body = JSON.stringify({ ...d, consent: true, file, title, page: window.location.href, lang });
  // A text body keeps this a simple request that Google accepts from another website, and
  // keepalive lets it finish even if the page changes. Some ad blockers and privacy settings block
  // "beacon" requests, so a normal request goes first and a beacon is only the fallback.
  const beacon = () => { navigator.sendBeacon?.(downloadFormUrl, new Blob([body], { type: 'text/plain;charset=utf-8' })); };
  try {
    void fetch(downloadFormUrl, { method: 'POST', mode: 'no-cors', body, keepalive: true }).catch(beacon);
  } catch {
    beacon();
  }
}
