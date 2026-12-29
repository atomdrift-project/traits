// Synthetic near miss: cold sends from a sheet, but no spintax variation.
const XLSX = require("xlsx");

function importRecipients(buffer) {
  const sheet = XLSX.read(buffer, { type: "array" }).Sheets.Sheet1;
  return XLSX.utils.sheet_to_json(sheet);
}

async function runCampaign(rows, template) {
  for (const row of rows) {
    await window.WPP.chat.sendTextMessage(row.phone + "@c.us", template, { createChat: true });
  }
}

module.exports = { importRecipients, runCampaign };
