// Google Apps Script: receives submissions from the lookup site and writes them to this Google Sheet.
// Setup: open your Google Sheet > Extensions > Apps Script, paste this file, then
// Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone > Deploy.
// Copy the Web app URL into CONFIG.endpoint in index.html.

const COLS = ['received', 'type', 'id', 'status', 'first', 'last', 'email', 'phone',
  'street', 'city', 'zip', 'matched_address', 'county_fips', 'lat', 'lon',
  'house_district', 'senate_district', 'supports', 'contact_ok', 'bill', 'action', 'legislator'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const name = d.type === 'action' ? 'Actions' : 'Lookups';
    const sh = ss.getSheetByName(name) || ss.insertSheet(name);
    if (sh.getLastRow() === 0) { sh.appendRow(COLS); sh.setFrozenRows(1); }
    // Prefix with ' so Sheets never treats submitted text as a formula.
    sh.appendRow(COLS.map(c => c === 'received' ? new Date() : clean(d[c])));
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

function clean(v) {
  if (v === undefined || v === null) return '';
  const s = String(v).slice(0, 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
