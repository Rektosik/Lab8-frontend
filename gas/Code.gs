const SHEET_NAME = 'TRAFFIC_LIGHTS';
const ALLOWED_SIGNALS = ['red', 'yellow', 'green'];

function json_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function jsonOk_(data) {
  return json_({ ok: true, data: data, error: null });
}

function jsonError_(code, message) {
  return json_({ ok: false, data: null, error: { code: code, message: message } });
}

function getSheet_() {
  const spreadsheetId = PropertiesService
    .getScriptProperties()
    .getProperty('DB_SPREADSHEET_ID');

  if (!spreadsheetId) {
    throw new Error('Script Property DB_SPREADSHEET_ID is not set');
  }

  const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName(SHEET_NAME);

  if (!sheet) {
    throw new Error('Sheet ' + SHEET_NAME + ' not found');
  }

  return sheet;
}

function listTrafficLights_() {
  const rows = getSheet_().getDataRange().getValues().slice(1);

  return rows
    .filter(function (row) { return row[0] !== ''; })
    .map(function (row) {
      return { id: String(row[0]), currentSignal: String(row[1]) };
    });
}

function doGet(e) {
  try {
    const action = e && e.parameter ? e.parameter.action : undefined;

    if (action !== 'list') {
      return jsonError_('unknown_action', 'Unsupported action');
    }

    return jsonOk_({ trafficLights: listTrafficLights_() });
  } catch (error) {
    return jsonError_('storage_error', error.message);
  }
}

function doPost(e) {
  try {
    let command;

    try {
      command = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    } catch (parseError) {
      return jsonError_('bad_request', 'Request body is not valid JSON');
    }

    if (command.action !== 'updateState') {
      return jsonError_('unknown_action', 'Unsupported action');
    }

    if (typeof command.id !== 'string' || command.id === '') {
      return jsonError_('invalid_id', 'Field id is required');
    }

    if (ALLOWED_SIGNALS.indexOf(command.currentSignal) === -1) {
      return jsonError_('invalid_signal', 'Unsupported traffic-light signal');
    }

    const sheet = getSheet_();
    const rows = sheet.getDataRange().getValues();

    for (let i = 1; i < rows.length; i++) {
      if (String(rows[i][0]) === command.id) {
        // оновлюємо лише стовпець current_signal (B)
        sheet.getRange(i + 1, 2).setValue(command.currentSignal);
        SpreadsheetApp.flush();

        return jsonOk_({
          trafficLight: {
            id: command.id,
            currentSignal: String(sheet.getRange(i + 1, 2).getValue()),
          },
        });
      }
    }

    return jsonError_('not_found', 'Traffic light not found');
  } catch (error) {
    return jsonError_('storage_error', error.message);
  }
}