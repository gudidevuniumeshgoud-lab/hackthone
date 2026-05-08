import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const colorMap = {
  red: { text: "text-red-400", bg: "bg-red-500", track: "bg-red-500/20", border: "border-red-500/40", glow: "shadow-[0_0_15px_rgba(239,68,68,0.3)]" },
  cyan: { text: "text-cyan-400", bg: "bg-cyan-500", track: "bg-cyan-500/20", border: "border-cyan-500/40", glow: "shadow-[0_0_15px_rgba(34,211,238,0.3)]" },
  purple: { text: "text-purple-400", bg: "bg-purple-500", track: "bg-purple-500/20", border: "border-purple-500/40", glow: "shadow-[0_0_15px_rgba(168,85,247,0.3)]" },
  green: { text: "text-green-400", bg: "bg-green-500", track: "bg-green-500/20", border: "border-green-500/40", glow: "shadow-[0_0_15px_rgba(34,197,94,0.3)]" },
};

const MetricCard = ({ metric, index }) => {
  const [displayVal, setDisplayVal] = useState(0);
  const c = colorMap[metric.color];

  useEffect(() => {
    let start = 0;
    const end = metric.value;
    const duration = 1200;
    const step = (end / duration) * 16;
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setDisplayVal(end); clearInterval(timer); }
      else setDisplayVal(parseFloat(start.toFixed(1)));
    }, 16);
    return () => clearInterval(timer);
  }, [metric.value]);

  return (
    <motion.div
      className={`glass-card p-5 border ${c.border} ${c.glow} hover:scale-[1.02] transition-transform duration-200`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-gray-400 text-xs font-body uppercase tracking-widest mb-1">{metric.label}</p>
          <div className="flex items-baseline gap-1.5">
            <span className={`font-display text-3xl font-bold ${c.text}`}>{displayVal}</span>
            <span className="text-gray-500 text-sm font-body">{metric.unit}</span>
          </div>
        </div>
        <div className={`text-3xl p-2 rounded-xl ${c.track}`}>
          {metric.icon}
        </div>
      </div>

      {/* Progress bar */}
      <div className={`w-full ${c.track} rounded-full h-2 mb-3`}>
        <motion.div
          className={`h-2 rounded-full ${c.bg}`}
          initial={{ width: 0 }}
          animate={{ width: `${metric.progress}%` }}
          transition={{ delay: index * 0.1 + 0.4, duration: 0.9, ease: "easeOut" }}
        />
      </div>

      <div className="flex items-center justify-between">
        <span className={`text-xs font-display font-bold ${c.text} tracking-wider`}>{metric.status}</span>
        <span className="text-gray-600 text-xs font-body">{metric.progress}%</span>
      </div>
    </motion.div>
  );
};

const HealthDashboard = ({ metrics }) => {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display text-lg font-bold text-white tracking-wider">HEALTH MONITOR</h2>
          <p className="text-gray-500 text-xs font-body mt-0.5">Real-time vitals overview</p>
        </div>
        <motion.div
          className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 px-3 py-1.5 rounded-full"
          animate={{ opacity: [1, 0.6, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-2 h-2 bg-green-400 rounded-full" />
          <span className="text-green-400 text-xs font-display font-bold tracking-widest">LIVE</span>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {metrics.map((m, i) => <MetricCard key={m.id} metric={m} index={i} />)}
      </div>
    </div>
  );
};

export default HealthDashboard;
