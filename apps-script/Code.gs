// ============================================================
// BMA Personal CRM — Apps Script Web App
// Paste this into Tools > Script Editor on your Google Sheet
// Deploy as Web App: Execute as Me, Anyone can access
// ============================================================

var SHEET_NAME = 'CRM_Master';

// CRM_Master columns — must match your sheet's header row exactly
var COLUMNS = [
  'contact_id',
  'full_name',
  'email',
  'phone',
  'company',
  'pipeline',
  'priority',
  'relationship_type',
  'interaction_date',
  'summary',
  'open_threads',
  'commitments',
  'action_items',
  'next_action_due',
  'notes',
  'freetext_input',
  'source',
  'submitted_at',
  'last_run_ts'
];

function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME);

    // Auto-create sheet + header if missing
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(COLUMNS);
    }

    var headerRow = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];

    // If sheet is empty, write headers first
    if (headerRow[0] === '') {
      sheet.appendRow(COLUMNS);
      headerRow = COLUMNS;
    }

    // Check for existing row by contact_id and update in place
    var contactId = payload.contact_id;
    var dataRange = sheet.getDataRange().getValues();
    var existingRow = -1;
    for (var i = 1; i < dataRange.length; i++) {
      var idCol = headerRow.indexOf('contact_id');
      if (idCol !== -1 && dataRange[i][idCol] === contactId) {
        existingRow = i + 1; // 1-indexed
        break;
      }
    }

    // Build row in header order
    var row = headerRow.map(function(col) {
      return payload[col] !== undefined ? payload[col] : '';
    });

    var rowNumber;
    if (existingRow !== -1) {
      // Update existing contact row
      sheet.getRange(existingRow, 1, 1, row.length).setValues([row]);
      rowNumber = existingRow;
    } else {
      // Append new contact
      sheet.appendRow(row);
      rowNumber = sheet.getLastRow();
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok', row: rowNumber, contact_id: contactId }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// doGet — health check
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: 'BMA CRM endpoint is live' }))
    .setMimeType(ContentService.MimeType.JSON);
}
