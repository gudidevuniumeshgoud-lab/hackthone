import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MdCheckCircle, MdAccessTime, MdNotifications } from "react-icons/md";

const statusConfig = {
  taken: { label: "Taken", color: "green", bg: "bg-green-500/15", border: "border-green-500/40", text: "text-green-400" },
  pending: { label: "Due Now", color: "red", bg: "bg-red-500/15", border: "border-red-500/60", text: "text-red-400" },
  upcoming: { label: "Upcoming", color: "cyan", bg: "bg-cyan-500/10", border: "border-cyan-500/30", text: "text-cyan-400" },
};

const MedicineCard = ({ med, onMarkTaken }) => {
  const cfg = statusConfig[med.status];

  return (
    <motion.div
      layout
      className={`glass-card p-4 border ${cfg.border} ${cfg.bg} relative overflow-hidden`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
    >
      {med.status === "pending" && (
        <motion.div
          className="absolute inset-0 bg-red-500/5 pointer-events-none"
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
      )}

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1">
          <span className="text-2xl mt-0.5">{med.icon}</span>
          <div className="flex-1 min-w-0">
            <p className="font-body font-bold text-white text-base truncate">{med.name}</p>
            <p className="text-gray-400 text-sm">{med.dosage}</p>
            <div className="flex items-center gap-2 mt-2">
              <MdAccessTime className="text-gray-500 text-sm" />
              <span className="text-gray-400 text-xs font-body">{med.time}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full border font-display font-bold tracking-wider ${cfg.bg} ${cfg.border} ${cfg.text}`}>
                {cfg.label}
              </span>
            </div>
          </div>
        </div>

        {med.status !== "taken" && (
          <motion.button
            onClick={() => onMarkTaken(med.id)}
            className="flex-shrink-0 p-2 rounded-xl bg-green-500/15 hover:bg-green-500/30 border border-green-500/40 text-green-400 transition-all"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="Mark as Taken"
          >
            <MdCheckCircle size={20} />
          </motion.button>
        )}
        {med.status === "taken" && (
          <MdCheckCircle className="text-green-400 text-2xl flex-shrink-0 mt-1" />
        )}
      </div>
    </motion.div>
  );
};

const MedicineReminders = ({ medicines: initialMeds }) => {
  const [medicines, setMedicines] = useState(initialMeds);
  const [toast, setToast] = useState(null);

  const markTaken = (id) => {
    setMedicines(prev => prev.map(m => m.id === id ? { ...m, status: "taken" } : m));
    const med = medicines.find(m => m.id === id);
    setToast(`✅ ${med.name} marked as taken`);
    setTimeout(() => setToast(null), 3000);
  };

  const takenCount = medicines.filter(m => m.status === "taken").length;

  return (
    <div className="glass-card p-6 h-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="font-display text-lg font-bold text-white tracking-wider">MEDICINE REMINDERS</h2>
          <p className="text-gray-500 text-xs font-body mt-0.5">{takenCount}/{medicines.length} taken today</p>
        </div>
        <MdNotifications className="text-cyan-400 text-2xl" />
      </div>

      {/* Progress bar */}
      <div className="w-full bg-white/10 rounded-full h-1.5 mb-5">
        <motion.div
          className="h-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-cyan-300"
          initial={{ width: 0 }}
          animate={{ width: `${(takenCount / medicines.length) * 100}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>

      <div className="space-y-3">
        {medicines.map((med, i) => (
          <motion.div key={med.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <MedicineCard med={med} onMarkTaken={markTaken} />
          </motion.div>
        ))}
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            className="fixed bottom-6 right-6 bg-green-500/20 border border-green-500/60 text-green-300 px-5 py-3 rounded-xl font-body text-sm backdrop-blur-lg z-50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MedicineReminders;
