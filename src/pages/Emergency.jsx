import { motion } from "framer-motion";
import SOSButton from "../components/emergency/SOSButton";
import { userProfile } from "../data/mockData";
import { MdPhone, MdLocationOn, MdPerson, MdWarning } from "react-icons/md";

const Emergency = ({ onSOS, onFall }) => {
  return (
    <motion.div
      className="space-y-6 max-w-2xl mx-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div>
        <h1 className="font-display text-2xl font-bold text-white mb-1">EMERGENCY CENTER</h1>
        <p className="text-gray-500 text-sm font-body">One tap to alert your entire care network</p>
      </div>

      <SOSButton onSOS={onSOS} onFall={onFall} />

      {/* Emergency contacts */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-2 mb-5">
          <MdWarning className="text-red-400" />
          <h2 className="font-display text-base font-bold text-white tracking-wider">EMERGENCY CONTACTS</h2>
        </div>
        <div className="space-y-4">
          {[
            { icon: MdPerson, label: "Primary Caregiver", name: userProfile.caregiver, phone: userProfile.caregiverPhone, color: "cyan" },
            { icon: MdPhone, label: "Emergency Contact", name: userProfile.emergencyContact, phone: userProfile.emergencyPhone, color: "red" },
          ].map((c, i) => (
            <motion.div
              key={i}
              className={`flex items-center justify-between p-4 rounded-xl border ${c.color === "cyan" ? "border-cyan-500/30 bg-cyan-500/5" : "border-red-500/30 bg-red-500/5"}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex items-center gap-3">
                <c.icon className={c.color === "cyan" ? "text-cyan-400 text-xl" : "text-red-400 text-xl"} />
                <div>
                  <p className="text-white font-body font-semibold text-sm">{c.name}</p>
                  <p className="text-gray-500 text-xs">{c.label}</p>
                </div>
              </div>
              <span className={`font-body text-sm ${c.color === "cyan" ? "text-cyan-300" : "text-red-300"}`}>{c.phone}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Location */}
      <div className="glass-card p-6 flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-500/40 flex items-center justify-center flex-shrink-0">
          <MdLocationOn className="text-cyan-400 text-2xl" />
        </div>
        <div>
          <p className="text-gray-500 text-xs font-body uppercase tracking-widest mb-1">Current Location</p>
          <p className="text-white font-body font-semibold">{userProfile.location}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Emergency;
