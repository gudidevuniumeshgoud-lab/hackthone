import { motion, AnimatePresence } from "framer-motion";
import { MdWarning, MdClose, MdPhone, MdCheckCircle } from "react-icons/md";
import { userProfile } from "../../data/mockData";

const EmergencyModal = ({ isActive, emergencyType, onDismiss }) => {
  const isFall = emergencyType === "fall";

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Overlay */}
          <motion.div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />

          {/* Blinking red border overlay */}
          <div className="absolute inset-0 emergency-blink pointer-events-none border-4 border-red-500 rounded-none z-10" />

          {/* Modal */}
          <motion.div
            className="relative z-20 w-full max-w-md"
            initial={{ scale: 0.7, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <div className="glass-card p-8 border-red-500/60 border-2 red-glow">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], rotate: [0, -5, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                  >
                    <MdWarning className="text-red-500 text-4xl" />
                  </motion.div>
                  <div>
                    <h2 className="font-display text-xl font-bold text-red-400">
                      {isFall ? "FALL DETECTED" : "SOS ACTIVATED"}
                    </h2>
                    <p className="text-gray-400 text-sm font-body">Emergency protocol initiated</p>
                  </div>
                </div>
                <button onClick={onDismiss} className="text-gray-500 hover:text-white transition-colors">
                  <MdClose size={24} />
                </button>
              </div>

              {/* Status */}
              <motion.div
                className="bg-red-500/15 border border-red-500/50 rounded-xl p-4 mb-6"
                animate={{ borderColor: ["rgba(239,68,68,0.5)", "rgba(239,68,68,1)", "rgba(239,68,68,0.5)"] }}
                transition={{ repeat: Infinity, duration: 1.2 }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <motion.div
                    className="w-3 h-3 bg-red-500 rounded-full"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 0.7 }}
                  />
                  <span className="font-display text-red-400 font-bold text-sm tracking-widest">ALERT SENT</span>
                </div>
                <p className="text-white font-body text-base leading-relaxed">
                  {isFall
                    ? "⚠️ Possible fall detected. Caregiver has been notified immediately."
                    : "🆘 Emergency Alert Sent Successfully. Help is on the way."}
                </p>
              </motion.div>

              {/* Notified contacts */}
              <div className="space-y-3 mb-6">
                <p className="text-gray-400 text-sm font-body uppercase tracking-wider">Notified Contacts</p>
                {[
                  { name: userProfile.caregiver, role: "Primary Caregiver", phone: userProfile.caregiverPhone },
                  { name: userProfile.emergencyContact, role: "Emergency Contact", phone: userProfile.emergencyPhone },
                ].map((contact, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center justify-between bg-white/5 rounded-xl px-4 py-3 border border-white/10"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.15 + 0.3 }}
                  >
                    <div>
                      <p className="text-white font-body font-semibold text-sm">{contact.name}</p>
                      <p className="text-gray-500 text-xs">{contact.role}</p>
                    </div>
                    <div className="flex items-center gap-2 text-green-400">
                      <MdCheckCircle size={16} />
                      <MdPhone size={16} />
                      <span className="text-xs font-body">{contact.phone}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Dismiss */}
              <motion.button
                onClick={onDismiss}
                className="w-full py-4 bg-red-500/20 hover:bg-red-500/35 border border-red-500/60 rounded-xl font-display font-bold text-red-300 tracking-widest transition-all duration-200 text-sm"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                DISMISS ALERT
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EmergencyModal;
