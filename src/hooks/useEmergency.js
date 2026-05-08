import { useState, useCallback, useRef } from "react";

export const useEmergency = () => {
  const [isActive, setIsActive] = useState(false);
  const [emergencyType, setEmergencyType] = useState(null); // "sos" | "fall"
  const audioCtxRef = useRef(null);

  const playAlarm = useCallback(() => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new AudioContext();
      const ctx = audioCtxRef.current;

      const playBeep = (startTime, freq, duration) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, startTime);
        osc.frequency.linearRampToValueAtTime(freq * 1.5, startTime + duration / 2);
        gain.gain.setValueAtTime(0.3, startTime);
        gain.gain.linearRampToValueAtTime(0, startTime + duration);
        osc.start(startTime);
        osc.stop(startTime + duration);
      };

      for (let i = 0; i < 6; i++) {
        playBeep(ctx.currentTime + i * 0.4, 880, 0.35);
        playBeep(ctx.currentTime + i * 0.4 + 0.2, 660, 0.15);
      }
    } catch (e) {
      console.warn("Audio not supported:", e);
    }
  }, []);

  const triggerEmergency = useCallback((type = "sos") => {
    setEmergencyType(type);
    setIsActive(true);
    playAlarm();
  }, [playAlarm]);

  const dismissEmergency = useCallback(() => {
    setIsActive(false);
    setEmergencyType(null);
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  }, []);

  return { isActive, emergencyType, triggerEmergency, dismissEmergency };
};
