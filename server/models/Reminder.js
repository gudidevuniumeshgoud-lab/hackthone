import mongoose from 'mongoose';

const reminderSchema = new mongoose.Schema({
  medicineName: { type: String, required: true },
  dosage: { type: String, required: true },
  time: { type: String, required: true }, // Format: HH:mm (24h)
  notes: { type: String },
  status: { type: String, enum: ['upcoming', 'taken', 'missed'], default: 'upcoming' },
  whatsappSent: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Reminder', reminderSchema);
