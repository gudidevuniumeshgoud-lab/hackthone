import cron from 'node-cron';
import Reminder from '../models/Reminder.js';
import { sendWhatsAppMessage } from './twilioService.js';
import dotenv from 'dotenv';

dotenv.config();

export const initScheduler = () => {
  console.log('⏰ Scheduler initialized...');

  // Run every minute
  cron.schedule('* * * * *', async () => {
    const now = new Date();
    const currentTime = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

    try {
      // Find upcoming reminders for current time that haven't been sent
      const reminders = await Reminder.find({
        time: currentTime,
        status: 'upcoming',
        whatsappSent: false
      });

      for (const reminder of reminders) {
        const messageBody = `💊 *ElderGuard AI Reminder*:\n\nTime to take *${reminder.medicineName}*.\nDosage: ${reminder.dosage}\nScheduled Time: ${reminder.time}\nNotes: ${reminder.notes || 'None'}`;
        
        const result = await sendWhatsAppMessage(process.env.USER_WHATSAPP_NUMBER, messageBody);
        
        if (result.success) {
          reminder.whatsappSent = true;
          await reminder.save();
          console.log(`✅ WhatsApp sent for ${reminder.medicineName} at ${currentTime}`);
        }
      }
    } catch (error) {
      console.error('❌ Scheduler Error:', error);
    }
  });
};
