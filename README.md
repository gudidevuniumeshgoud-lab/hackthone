# ElderGuard AI 🛡️
### Smart Elderly Care & Emergency Assistance System

A modern, AI-powered dashboard for elderly care — built for hackathon demos.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:5173
```

---

## 📁 Project Structure

```
src/
 ├── components/
 │    ├── layout/         → Navbar, Sidebar
 │    ├── emergency/      → EmergencyModal, SOSButton
 │    ├── reminders/      → MedicineReminders
 │    ├── voice/          → VoiceAssistant
 │    └── health/         → HealthDashboard
 ├── pages/
 │    ├── Dashboard.jsx   → Main overview
 │    ├── Emergency.jsx   → Emergency center
 │    ├── Health.jsx      → Health metrics
 │    ├── Reminders.jsx   → Medicine schedule
 │    └── Voice.jsx       → AI voice assistant
 ├── data/                → Mock data
 ├── hooks/               → useEmergency, useVoiceAssistant
 └── styles/              → Global CSS
```

---

## ✨ Features

| Feature | Description |
|---|---|
| 🆘 SOS Button | Animated pulsing SOS with alarm sound & modal |
| 🫳 Fall Detection | Simulated fall sensor trigger |
| 💊 Medicine Reminders | Cards with Mark as Taken + progress |
| 🎙️ Voice Assistant | Browser Speech Recognition + Synthesis |
| ❤️ Health Monitor | Heart rate, water, sleep, steps |
| 📱 Responsive | Mobile, tablet, desktop |

### Voice Commands
Say: **"Help"** · **"Emergency"** · **"Medicine Reminder"** · **"Health Status"**

---

## 🛠️ Tech Stack

- **React 18** + **Vite**
- **Tailwind CSS** — utility styling
- **Framer Motion** — animations
- **React Icons** — icon library
- **React Router v6** — navigation
- **Web Speech API** — voice recognition & synthesis

---

## 🎨 Design

- Dark glassmorphism UI
- Orbitron display font + Exo 2 body font
- Red emergency accents / Cyan AI accents
- Pulse rings, glow effects, smooth transitions
