// Paste this into the score spreadsheet: Extensions, Apps Script.
// It adds one row per finished assessment. It does not read other rows back to the site.

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var data = {};
  try {
    data = JSON.parse(e.postData && e.postData.contents ? e.postData.contents : "{}");
  } catch (err) {
    data = {};
  }
  var email = String(data.email || "").trim().slice(0, 120);
  var score = Number(data.score);
  var label = String(data.label || "").trim().slice(0, 80);
  if (!email || email.indexOf("@") < 1 || !isFinite(score)) {
    return ContentService.createTextOutput("no");
  }
  sheet.appendRow([new Date(), email, score, label]);
  return ContentService.createTextOutput("ok");
}
