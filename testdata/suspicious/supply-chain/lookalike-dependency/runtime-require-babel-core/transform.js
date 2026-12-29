const _babel = require('babel__core');
module.exports = (source) => _babel.transformSync(source);
