import * as _babel from 'babel__core';
import { ConfigSet } from './config/config-set';
export function configure(set) {
  return _babel.transformSync(set.source, new ConfigSet());
}
