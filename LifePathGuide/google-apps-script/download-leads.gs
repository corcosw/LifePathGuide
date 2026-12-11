/**
 * LifePathGuide – Free download lead logger
 *
 * SETUP (one time):
 * 1. Create a new Google Sheet (e.g. "LifePathGuide Leads").
 * 2. In the sheet: Extensions > Apps Script. Delete any code, paste this file, Save.
 * 3. Deploy > New deployment > Type: Web app
 *      Execute as: Me
 *      Who has access: Anyone
 *    Click Deploy, authorise, and copy the Web app URL (ends in /exec).
 * 4. Paste that URL into SHEET_ENDPOINT in free-guides.html.
 *
 * Optional: set NOTIFY_EMAIL to get an email for each new lead (sent from your Google account).
 */
const NOTIFY_EMAIL = ''; // e.g. 'simon@lifepathguide.info' – leave blank to disable

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Name', 'Email', 'Download', 'Page']);
    }
    const p = e.parameter || {};
    sheet.appendRow([new Date(), p.name || '', p.email || '', p.download || '', p.page || '']);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL, 'New free download: ' + (p.download || ''),
        'Name: ' + p.name + '\nEmail: ' + p.email + '\nDownload: ' + p.download);
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
