import { motion, AnimatePresence } from "framer-motion";
import { MdMic, MdMicOff, MdSmartToy } from "react-icons/md";
import { useVoiceAssistant } from "../../hooks/useVoiceAssistant";

const WaveAnimation = () => (
  <div className="flex items-center gap-1 h-8">
    {[...Array(5)].map((_, i) => (
      <motion.div
        key={i}
        className="w-1.5 bg-gradient-to-t from-cyan-600 to-cyan-300 rounded-full"
        animate={{ scaleY: [0.3, 1, 0.3] }}
        transition={{ repeat: Infinity, duration: 1, delay: i * 0.15 }}
        style={{ height: "100%", transformOrigin: "bottom" }}
      />
    ))}
  </div>
);

const VoiceAssistant = ({ onEmergencyTrigger }) => {
  const { isListening, transcript, aiResponse, isSpeaking, startListening, stopListening } =
    useVoiceAssistant(onEmergencyTrigger);

  const commands = ["Help", "Emergency", "Medicine Reminder", "Health Status"];

  return (
    <div className="glass-card p-6 h-full">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center cyan-glow">
          <MdSmartToy className="text-cyan-400 text-xl" />
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-white tracking-wider">AI VOICE ASSISTANT</h2>
          <p className="text-gray-500 text-xs font-body">Speak a command below</p>
        </div>
      </div>

      {/* Mic Button */}
      <div className="flex flex-col items-center gap-4 mb-6">
        <div className="relative">
          {isListening && (
            <>
              <motion.div className="absolute inset-0 rounded-full bg-cyan-500/20"
                animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                transition={{ repeat: Infinity, duration: 1.2 }} />
              <motion.div className="absolute inset-0 rounded-full bg-cyan-500/15"
                animate={{ scale: [1, 1.8], opacity: [0.4, 0] }}
                transition={{ repeat: Infinity, duration: 1.2, delay: 0.4 }} />
            </>
          )}
          <motion.button
            onClick={isListening ? stopListening : startListening}
            className={`relative w-20 h-20 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
              isListening
                ? "bg-cyan-500/25 border-cyan-400 cyan-glow"
                : "bg-white/5 border-white/20 hover:border-cyan-500/60 hover:bg-cyan-500/10"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.93 }}
          >
            {isListening
              ? <WaveAnimation />
              : <MdMic className="text-gray-300 text-3xl" />}
          </motion.button>
        </div>
        <p className="text-gray-500 text-xs font-body text-center">
          {isListening ? "🎙️ Listening..." : isSpeaking ? "🔊 Speaking..." : "Tap microphone to speak"}
        </p>
      </div>

      {/* Transcript */}
      <AnimatePresence>
        {transcript && (
          <motion.div
            className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 mb-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0 }}
          >
            <p className="text-gray-400 text-xs font-body uppercase tracking-widest mb-1">You said:</p>
            <p className="text-white font-body text-sm">"{transcript}"</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Response */}
      <AnimatePresence>
        {aiResponse && (
          <motion.div
            className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl px-4 py-3 mb-5"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0 }}
          >
            <div className="flex items-center gap-2 mb-1">
              <MdSmartToy className="text-cyan-400 text-sm" />
              <p className="text-cyan-400 text-xs font-display font-bold tracking-widest">ELDERGUARD AI:</p>
            </div>
            <p className="text-gray-200 font-body text-sm leading-relaxed">{aiResponse}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Commands */}
      <div>
        <p className="text-gray-600 text-xs font-body uppercase tracking-widest mb-3">Available Commands</p>
        <div className="flex flex-wrap gap-2">
          {commands.map((cmd) => (
            <span key={cmd} className="text-xs px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-gray-400 font-body hover:border-cyan-500/40 hover:text-cyan-300 transition-colors cursor-default">
              "{cmd}"
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VoiceAssistant;
