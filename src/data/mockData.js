// Mock data for ElderGuard AI

export const userProfile = {
  name: "Margaret Thompson",
  age: 74,
  location: "Room 204, Sunrise Care Home",
  caregiver: "Dr. Sarah Mitchell",
  caregiverPhone: "+1 (555) 892-4411",
  emergencyContact: "James Thompson (Son)",
  emergencyPhone: "+1 (555) 234-5678",
};

export const medicines = [
  {
    id: 1,
    name: "Amlodipine",
    dosage: "5mg — 1 Tablet",
    time: "8:00 AM",
    category: "Blood Pressure",
    status: "taken",
    icon: "💊",
  },
  {
    id: 2,
    name: "Metformin",
    dosage: "500mg — 1 Tablet",
    time: "1:00 PM",
    category: "Diabetes",
    status: "pending",
    icon: "💊",
  },
  {
    id: 3,
    name: "Atorvastatin",
    dosage: "20mg — 1 Tablet",
    time: "8:00 PM",
    category: "Cholesterol",
    status: "upcoming",
    icon: "💊",
  },
  {
    id: 4,
    name: "Vitamin D3",
    dosage: "1000 IU — 1 Capsule",
    time: "9:00 AM",
    category: "Supplement",
    status: "taken",
    icon: "🌿",
  },
];

export const healthMetrics = [
  {
    id: 1,
    label: "Heart Rate",
    value: 72,
    unit: "bpm",
    icon: "❤️",
    color: "red",
    min: 60,
    max: 100,
    progress: 72,
    status: "Normal",
  },
  {
    id: 2,
    label: "Water Intake",
    value: 5,
    unit: "glasses",
    icon: "💧",
    color: "cyan",
    min: 0,
    max: 8,
    progress: 62,
    status: "Moderate",
  },
  {
    id: 3,
    label: "Sleep Hours",
    value: 6.5,
    unit: "hrs",
    icon: "🌙",
    color: "purple",
    min: 0,
    max: 9,
    progress: 72,
    status: "Fair",
  },
  {
    id: 4,
    label: "Daily Steps",
    value: 2840,
    unit: "steps",
    icon: "👟",
    color: "green",
    min: 0,
    max: 5000,
    progress: 57,
    status: "Active",
  },
];

export const recentAlerts = [
  { id: 1, type: "medicine", message: "Metformin reminder due at 1:00 PM", time: "12:45 PM", read: false },
  { id: 2, type: "health", message: "Heart rate within normal range today", time: "11:30 AM", read: true },
  { id: 3, type: "system", message: "ElderGuard AI system check complete", time: "9:00 AM", read: true },
];

export const voiceCommands = [
  { command: "help", response: "I am ElderGuard AI. I can help you with emergencies, medicine reminders, and health status. Just ask me anything." },
  { command: "emergency", response: "Activating emergency alert. Notifying your caregiver and family immediately. Stay calm, help is on the way." },
  { command: "medicine reminder", response: "Your next medicine is Metformin, 500 milligrams, due at 1 PM. Please take it with water after lunch." },
  { command: "health status", response: "Your current health status looks good. Heart rate is 72 beats per minute, which is normal. You have taken 5 glasses of water today. Keep it up!" },
];
