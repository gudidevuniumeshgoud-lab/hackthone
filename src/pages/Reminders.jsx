import { motion } from "framer-motion";
import MedicineReminders from "../components/reminders/MedicineReminders";
import { medicines } from "../data/mockData";

const Reminders = () => (
  <motion.div className="space-y-6 max-w-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
    <div>
      <h1 className="font-display text-2xl font-bold text-white mb-1">MEDICINE REMINDERS</h1>
      <p className="text-gray-500 text-sm font-body">Daily medication schedule and tracking</p>
    </div>
    <MedicineReminders medicines={medicines} />
  </motion.div>
);

export default Reminders;
