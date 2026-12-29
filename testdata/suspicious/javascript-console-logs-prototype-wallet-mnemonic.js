"use strict";
const bip39 = require('bip39');
const elliptic = require('elliptic');

function generateKeyPairFromMnemonic(mnemonic) {
  const seed = bip39.mnemonicToSeedSync(mnemonic);
  const ec = new elliptic.ec('secp256k1');
  const keyPair = ec.genKeyPair({ entropy: seed.slice(0, 32) });
  return { privateKey: keyPair.getPrivate('hex') };
}

const mnemonic = 'adult south retreat sunny useless candy try enforce they cage motion visa train come panda artwork surprise swarm cruel shield humble leisure vendor hub';
const keyPair = generateKeyPairFromMnemonic(mnemonic);
console.log('mnemonic:', mnemonic);
console.log('Private Key:', keyPair.privateKey);
