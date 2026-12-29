'use strict';
const common = require('../common');
const assert = require('assert');
const fs = require('fs');

// Permission-denied self-write is expected to throw.
assert.throws(() => {
  fs.writeFileSync(__filename, 'should not write');
}, common.expectsError({ code: 'ERR_ACCESS_DENIED' }));
