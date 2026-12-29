const { simpleParser } = require('mailparser');
module.exports = async (raw) => (await simpleParser(raw)).subject;
