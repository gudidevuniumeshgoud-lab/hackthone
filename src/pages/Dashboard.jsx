import { motion } from "framer-motion";
import SOSButton from "../components/emergency/SOSButton";
import MedicineReminders from "../components/reminders/MedicineReminders";
import HealthDashboard from "../components/health/HealthDashboard";
import VoiceAssistant from "../components/voice/VoiceAssistant";
import { medicines, healthMetrics, userProfile } from "../data/mockData";
import { MdShield, MdAccessTime } from "react-icons/md";

const Dashboard = ({ onSOS, onFall, onEmergencyTrigger }) => {
  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  const dateStr = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <motion.h1
            className="font-display text-2xl md:text-3xl font-bold text-white"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Good day, <span className="gradient-text-cyan">{userProfile.name.split(" ")[0]}</span>
          </motion.h1>
          <div className="flex items-center gap-2 mt-1">
            <MdAccessTime className="text-gray-500 text-sm" />
            <span className="text-gray-500 text-sm font-body">{timeStr} · {dateStr}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 px-4 py-2 rounded-full">
          <MdShield className="text-green-400 text-base" />
          <span className="text-green-400 text-xs font-display font-bold tracking-widest hidden sm:block">PROTECTED</span>
        </div>
      </div>

      {/* Grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: SOS + Voice */}
        <div className="flex flex-col gap-6">
          <SOSButton onSOS={onSOS} onFall={onFall} />
          <VoiceAssistant onEmergencyTrigger={onEmergencyTrigger} />
        </div>

        {/* Middle: Health */}
        <div>
          <HealthDashboard metrics={healthMetrics} />
        </div>

        {/* Right: Medicine */}
        <div>
          <MedicineReminders medicines={medicines} />
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
