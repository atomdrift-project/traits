// Dynamic user-configured spreadsheet ID passed to an internal backend route
/* spreadsheetId: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms" */
async function syncUserRow(api, nodeData) {
  return api("/flow/sheet-row", {
    spreadsheetId: nodeData.sheetId,
    sheetName: nodeData.tabName
  });
}
