/**
 * Founders Game: email signups into a Google Sheet.
 *
 * The site's Subscribe form posts { email, secret } here; each new address
 * becomes a row in the "Signups" tab. Repeat addresses are not added twice.
 *
 * Setup (once):
 * 1. Create a Google Sheet for signups.
 * 2. In the sheet, open Extensions > Apps Script. Replace everything in the
 *    editor with this file and save.
 * 3. Set SECRET below to the SIGNUP_SHEET_SECRET value from the site's
 *    .env.local. The site and this script must use the same value.
 *    Set SPREADSHEET_ID to the Sheet's ID: the long part of its URL between
 *    /d/ and /edit. (A web app can't count on the script knowing which Sheet
 *    it belongs to, so it opens the Sheet by ID.)
 * 4. Deploy > New deployment > Select type: Web app.
 *    Execute as: Me. Who has access: Anyone. Deploy, and authorize when
 *    Google asks.
 * 5. Copy the web app URL (it ends in /exec) into SIGNUP_SHEET_URL in
 *    .env.local. For the live site, set SIGNUP_SHEET_URL and
 *    SIGNUP_SHEET_SECRET in the Vercel project's environment variables too.
 *
 * After changing this script, publish it with Deploy > Manage deployments >
 * Edit > Version: New version. The URL stays the same.
 */

const SECRET = 'PASTE_SIGNUP_SHEET_SECRET_HERE';
const SPREADSHEET_ID = 'PASTE_SPREADSHEET_ID_HERE';
const SHEET_NAME = 'Signups';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function doPost(e) {
  let body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false, error: 'bad request' });
  }

  if (SECRET === 'PASTE_SIGNUP_SHEET_SECRET_HERE' || body.secret !== SECRET) {
    return reply({ ok: false, error: 'unauthorized' });
  }

  const email = String(body.email || '').trim().toLowerCase();
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return reply({ ok: false, error: 'invalid email' });
  }

  // One write at a time, so two signups at once can't both pass the
  // duplicate check.
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getSheet();
    const rows = sheet.getLastRow();
    if (rows > 1) {
      const existing = sheet
        .getRange(2, 1, rows - 1, 1)
        .createTextFinder(email)
        .matchEntireCell(true)
        .findNext();
      if (existing) return reply({ ok: true, duplicate: true });
    }
    // A leading apostrophe stops Sheets from reading the value as a formula.
    sheet.appendRow([/^[=+\-]/.test(email) ? "'" + email : email, new Date()]);
  } finally {
    lock.releaseLock();
  }

  return reply({ ok: true });
}

function getSheet() {
  const book = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Email', 'Signed up']);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function reply(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
