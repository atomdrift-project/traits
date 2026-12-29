'use strict';

const { spawn } = require('child_process');

function slugify(value) {
  return String(value).trim().toLowerCase().replace(/\s+/g, '-');
}

function openEditor(file) {
  return spawn('vi', [file], { stdio: 'inherit' });
}

module.exports = { slugify, openEditor };
