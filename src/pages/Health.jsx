import { motion } from "framer-motion";
import HealthDashboard from "../components/health/HealthDashboard";
import { healthMetrics } from "../data/mockData";

const Health = () => (
  <motion.div className="space-y-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
    <div>
      <h1 className="font-display text-2xl font-bold text-white mb-1">HEALTH MONITOR</h1>
      <p className="text-gray-500 text-sm font-body">Live vitals and wellness tracking</p>
    </div>
    <HealthDashboard metrics={healthMetrics} />
  </motion.div>
);

export default Health;
