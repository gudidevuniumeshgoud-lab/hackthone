import { useState, useRef, useCallback } from "react";
import { voiceCommands } from "../data/mockData";

export const useVoiceAssistant = (onEmergencyTrigger) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const recognitionRef = useRef(null);

  const speak = useCallback((text) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.85;
    utterance.pitch = 1.1;
    utterance.volume = 1;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }, []);

  const handleCommand = useCallback((spoken) => {
    const lower = spoken.toLowerCase();
    const matched = voiceCommands.find(vc => lower.includes(vc.command));

    if (matched) {
      setAiResponse(matched.response);
      speak(matched.response);
      if (matched.command === "emergency" && onEmergencyTrigger) {
        setTimeout(() => onEmergencyTrigger("sos"), 1500);
      }
    } else {
      const fallback = "I'm sorry, I didn't catch that. You can say: Help, Emergency, Medicine Reminder, or Health Status.";
      setAiResponse(fallback);
      speak(fallback);
    }
  }, [speak, onEmergencyTrigger]);

  const startListening = useCallback(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setAiResponse("Voice recognition is not supported in this browser. Please use Chrome.");
      return;
    }

    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.lang = "en-US";
    recognitionRef.current.continuous = false;
    recognitionRef.current.interimResults = true;

    recognitionRef.current.onstart = () => setIsListening(true);
    recognitionRef.current.onresult = (e) => {
      const text = Array.from(e.results).map(r => r[0].transcript).join("");
      setTranscript(text);
      if (e.results[e.results.length - 1].isFinal) {
        handleCommand(text);
      }
    };
    recognitionRef.current.onerror = () => setIsListening(false);
    recognitionRef.current.onend = () => setIsListening(false);

    recognitionRef.current.start();
  }, [handleCommand]);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setIsListening(false);
  }, []);

  return { isListening, transcript, aiResponse, isSpeaking, startListening, stopListening };
};
