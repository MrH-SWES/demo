/** Separate RSVP collector. Does not touch the earlier date poll. */
const TAB='RSVPs';
const HEADERS=['Submitted at','Parent / caregiver','Classmate','Adults','Children','Favorite Pokemon'];
function setup(){
 const p=PropertiesService.getScriptProperties();let id=p.getProperty('RSVP_SPREADSHEET_ID');
 if(!id){
  const book=SpreadsheetApp.create("Maisy's Fifth Birthday — RSVPs");id=book.getId();
  const sheet=book.getSheets()[0];sheet.setName(TAB);sheet.getRange(1,1,1,HEADERS.length).setValues([HEADERS]).setFontWeight('bold');sheet.setFrozenRows(1);
  p.setProperty('RSVP_SPREADSHEET_ID',id);
 }
 Logger.log('PRIVATE RESPONSE SHEET: https://docs.google.com/spreadsheets/d/'+id+'/edit');
}
function doGet(){return HtmlService.createHtmlOutputFromFile('Index').setTitle("Maisy's birthday RSVP").addMetaTag('viewport','width=device-width, initial-scale=1');}
/**
 * Accepts a plain HTML form POST from GitHub Pages into a hidden iframe.
 * This avoids fetch/CORS and lets the RSVP dialog remain over the video.
 * The response sends only a success/failure receipt to the invitation page.
 */
function doPost(e){
  const requestId=String(e&&e.parameter&&e.parameter.requestId||'').slice(0,100);
  let ok=false;
  try{const result=submitRSVP(e&&e.parameter||{});ok=!!(result&&result.ok);}
  catch(err){console.error('RSVP save failed: '+String(err));}
  const receipt=JSON.stringify({type:'maisy-rsvp-receipt',requestId:requestId,ok:ok});
  const html='<!doctype html><html><head><meta charset="utf-8"></head><body><script>'+
    'window.parent.postMessage('+receipt+', "https://mrh-swes.github.io");'+
    '</'+'script><p>'+(ok?'RSVP saved.':'Unable to save RSVP. Please return to the invitation and retry.')+'</p></body></html>';
  return HtmlService.createHtmlOutput(html)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
function submitRSVP(data){
 if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Invalid request.');
 const parent=clean_(data.parent,100),child=clean_(data.classmate,100),pokemon=clean_(data.pokemon||'',80);
 const adults=Number(data.adults),children=Number(data.children);
 if(!parent||!child)throw Error('Both names are required.');
 if(!Number.isInteger(adults)||!Number.isInteger(children)||adults<0||children<0||adults>20||children>20||adults+children<1)throw Error('Invalid guest counts.');
 const id=PropertiesService.getScriptProperties().getProperty('RSVP_SPREADSHEET_ID');if(!id)throw Error('Please run setup() first.');
 const lock=LockService.getScriptLock();lock.waitLock(20000);
 try{
  const sheet=SpreadsheetApp.openById(id).getSheetByName(TAB);if(!sheet)throw Error('RSVP sheet not found.');
  const row=[new Date(),safe_(parent),safe_(child),adults,children,safe_(pokemon)];
  const norm=s=>String(s).trim().toLowerCase();let target=0,last=sheet.getLastRow();
  if(last>1){const rows=sheet.getRange(2,2,last-1,2).getDisplayValues();for(let i=0;i<rows.length;i++){if(norm(rows[i][0])===norm(parent)&&norm(rows[i][1])===norm(child)){target=i+2;break;}}}
  if(target)sheet.getRange(target,1,1,row.length).setValues([row]);else sheet.appendRow(row);
  SpreadsheetApp.flush();return {ok:true};
 }finally{lock.releaseLock();}
}
function clean_(s,max){return typeof s==='string'&&s.trim().length<=max?s.trim().replace(/\s+/g,' '):'';}
function safe_(s){return /^[=+@\-]/.test(s)?"'"+s:s;}
