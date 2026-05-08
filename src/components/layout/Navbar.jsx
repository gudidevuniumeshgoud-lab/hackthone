import { motion } from "framer-motion";
import { MdShield, MdNotifications, MdCircle } from "react-icons/md";
import { recentAlerts } from "../../data/mockData";
import { useState } from "react";

const Navbar = () => {
  const [showNotifs, setShowNotifs] = useState(false);
  const unread = recentAlerts.filter(a => !a.read).length;

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-30 h-16 flex items-center justify-between px-4 md:px-8"
      style={{ background: "rgba(8,11,20,0.85)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-500/30 to-red-700/20 border border-red-500/50 flex items-center justify-center red-glow">
          <MdShield className="text-red-400 text-lg" />
        </div>
        <div>
          <span className="font-display font-bold text-white text-base tracking-wider">Elder<span className="gradient-text-red">Guard</span></span>
          <span className="font-display text-cyan-400 text-base font-bold ml-1">AI</span>
        </div>
      </div>

      {/* Status */}
      <div className="hidden md:flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
        <motion.div animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
          <MdCircle className="text-green-400 text-xs" />
        </motion.div>
        <span className="text-gray-300 text-xs font-display tracking-widest">AI SYSTEM ACTIVE</span>
      </div>

      {/* Notifications */}
      <div className="relative">
        <motion.button
          className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-colors"
          onClick={() => setShowNotifs(!showNotifs)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <MdNotifications className="text-gray-300 text-xl" />
          {unread > 0 && (
            <motion.span
              className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-display font-bold"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              {unread}
            </motion.span>
          )}
        </motion.button>

        {/* Dropdown */}
        {showNotifs && (
          <motion.div
            className="absolute right-0 top-12 w-72 glass-card p-4 z-50"
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
          >
            <p className="font-display text-xs font-bold text-white tracking-widest mb-3">NOTIFICATIONS</p>
            <div className="space-y-2">
              {recentAlerts.map(alert => (
                <div key={alert.id} className={`flex items-start gap-3 p-2.5 rounded-xl ${!alert.read ? "bg-white/10" : "bg-white/4"}`}>
                  <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${!alert.read ? "bg-red-400" : "bg-gray-600"}`} />
                  <div>
                    <p className="text-gray-200 text-xs font-body leading-snug">{alert.message}</p>
                    <p className="text-gray-600 text-xs mt-0.5">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
