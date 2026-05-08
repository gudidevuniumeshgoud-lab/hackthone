import { motion } from "framer-motion";
import { MdWarning, MdPersonOff } from "react-icons/md";

const SOSButton = ({ onSOS, onFall }) => {
  return (
    <div className="glass-card p-6 md:p-8 flex flex-col items-center gap-8">
      <div className="text-center">
        <h2 className="font-display text-lg md:text-xl font-bold text-white tracking-wider mb-1">
          EMERGENCY SYSTEM
        </h2>
        <p className="text-gray-500 text-sm font-body">Tap SOS to immediately alert your caregiver</p>
      </div>

      {/* Main SOS Button */}
      <div className="relative flex items-center justify-center">
        {/* Pulse rings */}
        <div className="absolute w-40 h-40 bg-red-500/20 rounded-full sos-ring" />
        <div className="absolute w-40 h-40 bg-red-500/15 rounded-full sos-ring-2" />
        <div className="absolute w-40 h-40 bg-red-500/10 rounded-full sos-ring-3" />

        <motion.button
          onClick={onSOS}
          className="relative w-36 h-36 rounded-full bg-gradient-to-br from-red-500 to-red-700 red-glow font-display font-black text-3xl text-white tracking-widest border-4 border-red-400/60 z-10"
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.93 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          SOS
        </motion.button>
      </div>

      {/* Fall Detection */}
      <div className="w-full border-t border-white/10 pt-6">
        <p className="text-gray-500 text-xs text-center font-body uppercase tracking-widest mb-4">
          Simulated Sensor Input
        </p>
        <motion.button
          onClick={onFall}
          className="w-full flex items-center justify-center gap-3 py-4 bg-orange-500/10 hover:bg-orange-500/25 border border-orange-500/40 hover:border-orange-500/80 rounded-xl transition-all duration-200 group"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
        >
          <MdPersonOff className="text-orange-400 text-2xl group-hover:scale-110 transition-transform" />
          <div className="text-left">
            <p className="font-display text-sm font-bold text-orange-300 tracking-wider">SIMULATE FALL DETECTION</p>
            <p className="text-gray-500 text-xs font-body">Trigger AI fall sensor alert</p>
          </div>
        </motion.button>
      </div>
    </div>
  );
};

export default SOSButton;
