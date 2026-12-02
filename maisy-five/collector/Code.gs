/**
 * Maisy's fifth birthday date poll — private Google Sheets collector.
 * Paste this into a new standalone Apps Script project as Code.gs.
 * Run setup() once as the owning Google account, then deploy as a web app:
 * Execute as: Me; Who has access: Anyone.
 * Do not put the spreadsheet URL or ID into the public GitHub site.
 */
const DAYS = ['2026-12-19', '2026-12-20', '2027-01-02', '2027-01-03'];
const OPTIONS = ['no','yes','preferred'];
const HEADERS = ['Submitted at','Classmate','Parent / caregiver','Dec 19','Dec 20','Jan 2','Jan 3'];
const TAB = 'Responses';

function setup() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty('POLL_SPREADSHEET_ID');
  if (!id) {
    const ss = SpreadsheetApp.create("Maisy's Fifth Birthday — Date Poll Responses");
    id = ss.getId();
    const sh = ss.getSheets()[0];
    sh.setName(TAB);
    sh.getRange(1,1,1,HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    sh.setFrozenRows(1);
    props.setProperty('POLL_SPREADSHEET_ID', id);
  }
  Logger.log('PRIVATE RESPONSE SHEET: https://docs.google.com/spreadsheets/d/' + id + '/edit');
}

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle("Maisy's fifth birthday — date poll");
}

function submitPoll(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Invalid response.');
  const classmate = cleanName_(data.classmate);
  const parent = cleanName_(data.parent);
  if (!classmate || !parent) throw new Error('Please include both names.');
  const choices = DAYS.map(day => {
    const val = data['date_' + day];
    if (OPTIONS.indexOf(val) < 0) throw new Error('Please choose an answer for every date.');
    return val;
  });
  if (choices.filter(v => v === 'preferred').length !== 1) {
    throw new Error('Please select exactly one preferred date.');
  }
  const id = PropertiesService.getScriptProperties().getProperty('POLL_SPREADSHEET_ID');
  if (!id) throw new Error('The response collector has not been set up.');
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.openById(id);
    const sheet = ss.getSheetByName(TAB);
    if (!sheet) throw new Error('Response sheet is missing.');
    const row = [new Date(), safeCell_(classmate), safeCell_(parent), ...choices.map(pretty_)];
    // One editable response per classmate + parent pair; resubmission replaces the earlier row.
    const last = sheet.getLastRow();
    let target = null;
    if (last > 1) {
      const prior = sheet.getRange(2,2,last-1,2).getDisplayValues();
      const normalize = s => String(s).trim().toLocaleLowerCase();
      for (let i=0;i<prior.length;i++) {
        if (normalize(prior[i][0]) === normalize(classmate) &&
            normalize(prior[i][1]) === normalize(parent)) { target = i+2; break; }
      }
    }
    if (target) sheet.getRange(target,1,1,row.length).setValues([row]);
    else sheet.appendRow(row);
    SpreadsheetApp.flush();
    return {ok: true};
  } finally {
    lock.releaseLock();
  }
}
function cleanName_(value) {
  if (typeof value !== 'string') return '';
  const text = value.trim().replace(/\s+/g,' ');
  if (text.length > 100 || text.length < 1) return '';
  return text;
}
function safeCell_(value) {
  // Prevent entered names from being interpreted as Sheets formulas.
  return /^[=+@\-]/.test(value) ? "'" + value : value;
}
function pretty_(value) {
  return {no: "Can't make it",yes: "Can make it",preferred: "Preferred"}[value];
}
