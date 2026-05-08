import Reminder from '../models/Reminder.js';

export const getReminders = async (req, res) => {
  try {
    const reminders = await Reminder.find().sort({ time: 1 });
    res.json(reminders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createReminder = async (req, res) => {
  const reminder = new Reminder({
    medicineName: req.body.medicineName,
    dosage: req.body.dosage,
    time: req.body.time,
    notes: req.body.notes,
  });

  try {
    const newReminder = await reminder.save();
    res.status(201).json(newReminder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findById(req.params.id);
    if (!reminder) return res.status(404).json({ message: 'Reminder not found' });

    if (req.body.medicineName) reminder.medicineName = req.body.medicineName;
    if (req.body.dosage) reminder.dosage = req.body.dosage;
    if (req.body.time) reminder.time = req.body.time;
    if (req.body.notes) reminder.notes = req.body.notes;
    if (req.body.status) reminder.status = req.body.status;

    const updated = await reminder.save();
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteReminder = async (req, res) => {
  try {
    await Reminder.findByIdAndDelete(req.params.id);
    res.json({ message: 'Reminder deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
