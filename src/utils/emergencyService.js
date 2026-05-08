/**
 * Emergency Service utility to handle real-time alerts.
 */

// WARNING: In a production app, you should NEVER call Twilio directly from the frontend
// as it exposes your Auth Token. This should be handled via a secure backend/serverless function.
export const sendWhatsAppAlert = async (patientName, coords, address) => {
  const TWILIO_SID = import.meta.env.VITE_TWILIO_SID;
  const TWILIO_TOKEN = import.meta.env.VITE_TWILIO_TOKEN;
  const FROM_WHATSAPP = import.meta.env.VITE_TWILIO_WHATSAPP_FROM; // e.g. "whatsapp:+14155238886"
  const TO_WHATSAPP = import.meta.env.VITE_TWILIO_WHATSAPP_TO; // Caregiver's number

  if (!TWILIO_SID || !TWILIO_TOKEN) {
    console.warn("Twilio credentials missing. WhatsApp alert skipped.");
    return { success: false, message: "Twilio credentials missing" };
  }

  const mapsLink = `https://www.google.com/maps?q=${coords.lat},${coords.lng}`;
  const timestamp = new Date().toLocaleString();
  
  const message = `🚨 *EMERGENCY ALERT* 🚨\n\n` +
                  `Patient: ${patientName}\n` +
                  `Time: ${timestamp}\n` +
                  `Location: ${address}\n` +
                  `GPS: ${coords.lat}, ${coords.lng}\n` +
                  `Maps Link: ${mapsLink}`;

  try {
    const response = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${TWILIO_SID}/Messages.json`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: "Basic " + btoa(`${TWILIO_SID}:${TWILIO_TOKEN}`),
        },
        body: new URLSearchParams({
          From: FROM_WHATSAPP,
          To: TO_WHATSAPP,
          Body: message,
        }),
      }
    );

    const data = await response.json();
    if (response.ok) {
      console.log("WhatsApp alert sent successfully:", data.sid);
      return { success: true, sid: data.sid };
    } else {
      throw new Error(data.message);
    }
  } catch (error) {
    console.error("Failed to send WhatsApp alert:", error);
    return { success: false, error: error.message };
  }
};
