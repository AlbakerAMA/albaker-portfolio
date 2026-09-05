"use client";

import React, { useState, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function SoundToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const toggleSound = () => {
    if (isPlaying) {
      if (gainRef.current && audioContextRef.current) {
        gainRef.current.gain.exponentialRampToValueAtTime(
          0.0001,
          audioContextRef.current.currentTime + 0.3
        );
        setTimeout(() => {
          oscillatorRef.current?.stop();
          oscillatorRef.current?.disconnect();
          oscillatorRef.current = null;
        }, 300);
      }
      setIsPlaying(false);
    } else {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = audioContextRef.current || new AudioCtx();
        audioContextRef.current = ctx;

        if (ctx.state === "suspended") {
          ctx.resume();
        }

        // Generate warm 55Hz subtle ambient cinema tone
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(55, ctx.currentTime);

        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.04, ctx.currentTime + 0.5);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        oscillatorRef.current = osc;
        gainRef.current = gain;

        setIsPlaying(true);
      } catch (err) {
        console.error("Audio error:", err);
      }
    }
  };

  return (
    <button
      type="button"
      onClick={toggleSound}
      title={isPlaying ? "Mute Ambient Sound" : "Enable Ambient Sound"}
      aria-label={isPlaying ? "Mute Ambient Sound" : "Enable Ambient Sound"}
      className="fixed bottom-6 right-6 z-[9990] w-12 h-12 rounded-full bg-sec text-white border border-white/20 flex items-center justify-center shadow-2xl hover:scale-110 hover:border-thr transition-all duration-300 group cursor-pointer"
    >
      {isPlaying ? (
        <Volume2 className="w-5 h-5 text-thr animate-pulse" />
      ) : (
        <VolumeX className="w-5 h-5 text-white/60 group-hover:text-white" />
      )}
    </button>
  );
}
