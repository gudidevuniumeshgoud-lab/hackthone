import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import {
  MdDashboard,
  MdWarning,
  MdMedication,
  MdFavorite,
  MdMic,
  MdShield,
} from "react-icons/md";

const navItems = [
  { to: "/", label: "Dashboard", icon: MdDashboard },
  { to: "/emergency", label: "Emergency", icon: MdWarning },
  { to: "/reminders", label: "Reminders", icon: MdMedication },
  { to: "/health", label: "Health", icon: MdFavorite },
  { to: "/voice", label: "Voice AI", icon: MdMic },
];

const Sidebar = () => {
  return (
    <motion.aside
      className="fixed left-0 top-16 bottom-0 w-16 md:w-56 z-20 flex flex-col py-6 px-2 md:px-4 gap-2"
      style={{ background: "rgba(8,11,20,0.75)", backdropFilter: "blur(20px)", borderRight: "1px solid rgba(255,255,255,0.06)" }}
      initial={{ x: -80 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      {/* User Badge */}
      <div className="hidden md:flex items-center gap-3 px-3 py-3 mb-4 glass-card border-cyan-500/20">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/30 to-cyan-700/20 border border-cyan-500/50 flex items-center justify-center text-base">
          👵
        </div>
        <div className="min-w-0">
          <p className="text-white text-xs font-body font-semibold truncate">Margaret T.</p>
          <p className="text-gray-500 text-xs">Age 74</p>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex flex-col gap-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative ${
                isActive
                  ? "bg-cyan-500/15 border border-cyan-500/40 text-cyan-400 cyan-glow"
                  : "text-gray-500 hover:text-gray-200 hover:bg-white/5 border border-transparent"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={`text-xl flex-shrink-0 ${isActive ? "text-cyan-400" : "text-gray-500 group-hover:text-gray-300"}`} />
                <span className="hidden md:block text-sm font-body font-medium">{label}</span>
                {label === "Emergency" && (
                  <motion.div
                    className="hidden md:block ml-auto w-2 h-2 bg-red-500 rounded-full"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom branding */}
      <div className="mt-auto hidden md:flex items-center gap-2 px-3">
        <MdShield className="text-gray-700 text-sm" />
        <span className="text-gray-700 text-xs font-body">ElderGuard v1.0</span>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
