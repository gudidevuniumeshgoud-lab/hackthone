import { motion } from "framer-motion";
import VoiceAssistant from "../components/voice/VoiceAssistant";

const Voice = ({ onEmergencyTrigger }) => (
  <motion.div className="space-y-6 max-w-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
    <div>
      <h1 className="font-display text-2xl font-bold text-white mb-1">AI VOICE ASSISTANT</h1>
      <p className="text-gray-500 text-sm font-body">Hands-free control and emergency help</p>
    </div>
    <VoiceAssistant onEmergencyTrigger={onEmergencyTrigger} />
  </motion.div>
);

export default Voice;
