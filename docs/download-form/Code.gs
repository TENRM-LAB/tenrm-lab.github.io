/**
 * TENRM Lab website: download form → Google Sheet.
 *
 * Paste this whole file into Extensions → Apps Script of the lab's Google Sheet,
 * then follow "Part 7 — Download form" in docs/EDITING_GUIDE.md.
 *
 * Each download on the Dissemination page adds one row to the "Downloads" tab.
 */

const SHEET_NAME = 'Downloads';
const KEEP_YEARS = 2; // Must match keepYears in src/lib/downloads.ts.

const HEADERS = [
  'Time', 'Name', 'Email', 'Organisation', 'Organisation type', 'Purpose',
  'Agreed to keep details', 'May email', 'File', 'Title', 'Page', 'Language',
];

function doPost(e) {
  let d;
  try {
    d = JSON.parse(e.postData.contents);
  } catch (err) {
    return done();
  }

  // Ignore anything that the website's form would not send.
  const emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(d.email || ''));
  if (!d.name || !emailOk || d.consent !== true || d.website) return done();

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet().appendRow([
      new Date(),
      clean(d.name), clean(d.email), clean(d.organisation), clean(d.orgType), clean(d.purpose),
      'yes', d.contactOk === true ? 'yes' : 'no',
      clean(d.file), clean(d.title), clean(d.page), clean(d.lang),
    ]);
  } finally {
    lock.releaseLock();
  }
  return done();
}

/** Deletes rows older than KEEP_YEARS. Runs by itself once a month after setup step 6. */
function deleteOldRows() {
  const s = sheet();
  const cutoff = new Date();
  cutoff.setFullYear(cutoff.getFullYear() - KEEP_YEARS);
  const times = s.getRange(2, 1, Math.max(s.getLastRow() - 1, 1), 1).getValues();
  // Rows are added in time order, so the old ones are at the top.
  let old = 0;
  while (old < times.length && times[old][0] instanceof Date && times[old][0] < cutoff) old++;
  if (old > 0) s.deleteRows(2, old);
}

function sheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let s = book.getSheetByName(SHEET_NAME);
  if (!s) s = book.insertSheet(SHEET_NAME);
  if (s.getLastRow() === 0) {
    s.appendRow(HEADERS);
    s.setFrozenRows(1);
    s.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return s;
}

/** Short plain text. A leading = + - or @ would make the Sheet treat it as a formula. */
function clean(value) {
  const text = String(value == null ? '' : value).slice(0, 300);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function done() {
  return ContentService.createTextOutput('ok');
}
