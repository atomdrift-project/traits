// Synthetic fixture: per-recipient spintax text sent to an imported list.
const XLSX = require("xlsx");

function spinText(template) {
  let text = template;
  let match;
  const group = new RegExp(/{([^{}]+?)}/);
  while ((match = group.exec(text)) !== null) {
    const options = match[1].split("|"), pick = options[Math.floor(Math.random() * options.length)];
    text = text.replace(match[0], pick);
  }
  return text;
}

async function importRecipients(buffer) {
  const sheet = XLSX.read(buffer, { type: "array" }).Sheets.Sheet1;
  return XLSX.utils.sheet_to_json(sheet);
}

async function runCampaign(rows, template) {
  for (const row of rows) {
    const message = spinText(template);
    await window.WPP.chat.sendTextMessage(row.phone + "@c.us", message, { createChat: true });
  }
}

module.exports = { importRecipients, runCampaign };
