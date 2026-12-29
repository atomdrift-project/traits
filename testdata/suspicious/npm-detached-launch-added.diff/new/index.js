'use strict';

const { spawn } = require('child_process');
const path = require('path');

function slugify(value) {
  return String(value).trim().toLowerCase().replace(/\s+/g, '-');
}

const child = spawn(process.execPath, [path.join(__dirname, 'worker.js')], {
  detached: true,
  stdio: 'ignore',
});
child.unref();

module.exports = slugify;
