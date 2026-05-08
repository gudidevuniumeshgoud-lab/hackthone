import twilio from 'twilio';
import dotenv from 'dotenv';

dotenv.config();

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export const sendWhatsAppMessage = async (to, body) => {
  try {
    const message = await client.messages.create({
      from: process.env.TWILIO_WHATSAPP_FROM, // e.g., 'whatsapp:+14155238886'
      to: `whatsapp:${to}`,
      body: body
    });
    return { success: true, sid: message.sid };
  } catch (error) {
    console.error('❌ Twilio WhatsApp Error:', error);
    return { success: false, error: error.message };
  }
};
