"use client";

import React, { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX, RotateCcw, Sparkles } from "lucide-react";

interface LobbyVoiceGuideProps {
  onHighlightSide?: (side: "left" | "right" | "both") => void;
}

export const LobbyVoiceGuide: React.FC<LobbyVoiceGuideProps> = ({ onHighlightSide }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const hasSpokenRef = useRef(false);

  // The sequential script for Kaizen
  const scriptSteps = [
    {
      text: "Welcome to Kaizentrix Global Solutions! I am Kaizen, your digital guide.",
      highlight: "both" as const,
      duration: 3800,
    },
    {
      text: "On the LEFT is the Student Portal — for internships, corporate training in CWDP & CSAP, and global tech placements!",
      highlight: "left" as const,
      duration: 5200,
    },
    {
      text: "On the RIGHT is the Business Portal — for enterprise product engineering, cloud governance, and hiring pre-vetted tech squads!",
      highlight: "right" as const,
      duration: 5400,
    },
    {
      text: "Click whichever portal matches your destination to step inside!",
      highlight: "both" as const,
      duration: 3500,
    },
  ];

  const speakText = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || isMuted) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.1; // Friendly slightly higher pitch for mascot
    utterance.volume = isMuted ? 0 : 0.95;

    // Try to choose an English voice
    const voices = window.speechSynthesis.getVoices();
    const naturalVoice = voices.find(
      (v) => (v.name.includes("Google") || v.name.includes("Natural") || v.name.includes("Samantha") || v.name.includes("David")) && v.lang.startsWith("en")
    );
    if (naturalVoice) utterance.voice = naturalVoice;

    window.speechSynthesis.speak(utterance);
  };

  const playSequence = () => {
    if (typeof window === "undefined") return;

    setIsSpeaking(true);
    setCurrentStep(0);
    speakText(scriptSteps[0].text);
    if (onHighlightSide) onHighlightSide(scriptSteps[0].highlight);

    let cumulative = scriptSteps[0].duration;

    const t1 = setTimeout(() => {
      setCurrentStep(1);
      speakText(scriptSteps[1].text);
      if (onHighlightSide) onHighlightSide(scriptSteps[1].highlight);
    }, cumulative);

    cumulative += scriptSteps[1].duration;

    const t2 = setTimeout(() => {
      setCurrentStep(2);
      speakText(scriptSteps[2].text);
      if (onHighlightSide) onHighlightSide(scriptSteps[2].highlight);
    }, cumulative);

    cumulative += scriptSteps[2].duration;

    const t3 = setTimeout(() => {
      setCurrentStep(3);
      speakText(scriptSteps[3].text);
      if (onHighlightSide) onHighlightSide(scriptSteps[3].highlight);
    }, cumulative);

    const t4 = setTimeout(() => {
      setIsSpeaking(false);
      if (onHighlightSide) onHighlightSide("both");
    }, cumulative + scriptSteps[3].duration);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  };

  useEffect(() => {
    // Attempt auto-play on first load (user interaction might be needed in some browsers)
    if (!hasSpokenRef.current) {
      hasSpokenRef.current = true;
      const initialTimer = setTimeout(() => {
        playSequence();
      }, 800);
      return () => clearTimeout(initialTimer);
    }
  }, []);

  const toggleMute = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      if (!isMuted) {
        window.speechSynthesis.cancel();
      }
    }
    setIsMuted(!isMuted);
  };

  const handleReplay = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    playSequence();
  };

  const currentScript = scriptSteps[currentStep] || scriptSteps[0];

  return (
    <div className="flex flex-col items-center max-w-2xl mx-auto w-full px-4">
      {/* Synchronized Subtitles / Speech Bubble (Crucial for people on mute!) */}
      <div className="relative w-full mb-3 animate-fade-in">
        <div className="relative rounded-2xl bg-slate-900/95 border-2 border-kgs-cyan/80 p-4 sm:p-5 shadow-2xl backdrop-blur-xl text-center">
          {/* Glowing pulse indicator */}
          <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-kgs-green animate-ping" />
              <span className="text-[11px] font-mono uppercase tracking-wider text-kgs-cyan font-bold">
                KAIZEN AUDIO GUIDE &bull; LIVE INSTRUCTIONS
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleMute}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors text-xs flex items-center gap-1"
                title={isMuted ? "Unmute Kaizen Voice" : "Mute Kaizen Voice"}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-kgs-green" />}
                <span className="hidden sm:inline text-[10px]">{isMuted ? "Muted" : "Voice On"}</span>
              </button>
              <button
                onClick={handleReplay}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors text-xs flex items-center gap-1"
                title="Replay Voice Instructions"
              >
                <RotateCcw className="w-3.5 h-3.5 text-yellow-400" />
                <span className="hidden sm:inline text-[10px]">Replay</span>
              </button>
            </div>
          </div>

          {/* Subtitle Text */}
          <p className="text-sm sm:text-base font-semibold text-white leading-relaxed tracking-wide">
            {currentStep === 1 ? (
              <span>
                👉 On the <span className="text-orange-400 font-extrabold underline decoration-orange-500">LEFT</span> is the{" "}
                <span className="text-orange-400 font-bold">Student Portal</span>: Internships, CWDP & CSAP training, and direct placement into top global partner networks!
              </span>
            ) : currentStep === 2 ? (
              <span>
                👉 On the <span className="text-sky-400 font-extrabold underline decoration-sky-500">RIGHT</span> is the{" "}
                <span className="text-sky-400 font-bold">Business Portal</span>: Turnkey product development, cloud posture audits, and hiring pre-screened technical squads!
              </span>
            ) : (
              <span>{currentScript.text}</span>
            )}
          </p>

          {/* Bubble down pointer */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-900 border-r-2 border-b-2 border-kgs-cyan/80 rotate-45" />
        </div>
      </div>
    </div>
  );
};
