"use client";

import React, { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX, RotateCcw, Sparkles, Play, GraduationCap, Building2 } from "lucide-react";

interface LobbyVoiceGuideProps {
  onHighlightSide?: (side: "left" | "right" | "both") => void;
}

export const LobbyVoiceGuide: React.FC<LobbyVoiceGuideProps> = ({ onHighlightSide }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [hasStartedAudio, setHasStartedAudio] = useState(false);
  const hasSpokenRef = useRef(false);

  // The sequential script for Kaizen
  const scriptSteps = [
    {
      text: "Welcome to Kaizentrix Global Solutions! I am Kaizen, your virtual guide. Please look at both portals ahead.",
      highlight: "both" as const,
      duration: 4000,
      badge: "BOTH PORTALS",
    },
    {
      text: "To your LEFT is the Student Portal — for internships, corporate training in CWDP and CSAP, and global tech career placements!",
      highlight: "left" as const,
      duration: 5600,
      badge: "LEFT DOOR: STUDENT PORTAL",
    },
    {
      text: "To your RIGHT is the Business Portal — for enterprise product engineering, cloud governance, and hiring pre-vetted tech squads!",
      highlight: "right" as const,
      duration: 5800,
      badge: "RIGHT DOOR: BUSINESS PORTAL",
    },
    {
      text: "Click on either doorway now to step directly into your dedicated portal!",
      highlight: "both" as const,
      duration: 3800,
      badge: "SELECT YOUR DESTINATION",
    },
  ];

  const speakText = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || isMuted) return;

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.1; // Friendly slightly higher pitch for Kaizen mascot
      utterance.volume = isMuted ? 0 : 1.0;

      // Select an English voice
      const voices = window.speechSynthesis.getVoices();
      const naturalVoice = voices.find(
        (v) =>
          (v.name.includes("Google") ||
            v.name.includes("Natural") ||
            v.name.includes("Samantha") ||
            v.name.includes("David") ||
            v.name.includes("Zira")) &&
          v.lang.startsWith("en")
      );
      if (naturalVoice) utterance.voice = naturalVoice;

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("Speech synthesis error:", e);
    }
  };

  const playSequence = () => {
    if (typeof window === "undefined") return;

    setHasStartedAudio(true);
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
    if (!hasSpokenRef.current) {
      hasSpokenRef.current = true;
      const initialTimer = setTimeout(() => {
        playSequence();
      }, 700);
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

  return (
    <div className="flex flex-col items-center max-w-3xl mx-auto w-full px-4">
      {/* Prominent Synchronized Subtitles / Speech Bubble (Crucial for people on mute!) */}
      <div className="relative w-full mb-3 animate-fade-in">
        <div className="relative rounded-3xl bg-slate-900/95 border-2 border-cyan-400/70 p-4 sm:p-6 shadow-2xl backdrop-blur-2xl text-center">
          {/* Header Bar */}
          <div className="flex items-center justify-between gap-2 mb-3 pb-2.5 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold">
                KAIZEN SPOKEN INSTRUCTIONS &bull; LIVE AUDIO & SUBTITLES
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={toggleMute}
                className="px-2.5 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors text-xs flex items-center gap-1.5 border border-slate-700"
                title={isMuted ? "Unmute Kaizen Voice" : "Mute Kaizen Voice"}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
                <span className="text-[11px] font-semibold">{isMuted ? "Unmute" : "Mute Voice"}</span>
              </button>
              <button
                onClick={handleReplay}
                className="px-2.5 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors text-xs flex items-center gap-1.5 border border-slate-700"
                title="Replay Voice Instructions"
              >
                <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-[11px] font-semibold">Replay</span>
              </button>
            </div>
          </div>

          {/* Explicit Side Indicator Banner */}
          <div className="mb-3 flex items-center justify-center gap-3">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                currentStep === 1
                  ? "bg-orange-500 text-white ring-2 ring-orange-300 scale-105"
                  : "bg-orange-500/15 text-orange-400 border border-orange-500/30"
              }`}
            >
              👈 LEFT DOOR: STUDENTS & CANDIDATES
            </span>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                currentStep === 2
                  ? "bg-sky-500 text-white ring-2 ring-sky-300 scale-105"
                  : "bg-sky-500/15 text-sky-400 border border-sky-500/30"
              }`}
            >
              👉 RIGHT DOOR: BUSINESSES & CLIENTS
            </span>
          </div>

          {/* Subtitle Dialogue (Clear, Large, High Contrast for Mute Users) */}
          <p className="text-sm sm:text-lg font-bold text-white leading-relaxed tracking-wide min-h-[3.2rem] flex items-center justify-center">
            {currentStep === 1 ? (
              <span>
                👉 To your <span className="text-orange-400 font-extrabold underline decoration-orange-500 text-xl">LEFT</span> is the{" "}
                <span className="text-orange-400 font-black">STUDENT PORTAL</span> — For internships, CWDP & CSAP live customer sprints, and direct placements into top tech companies!
              </span>
            ) : currentStep === 2 ? (
              <span>
                👉 To your <span className="text-sky-400 font-extrabold underline decoration-sky-500 text-xl">RIGHT</span> is the{" "}
                <span className="text-sky-400 font-black">BUSINESS PORTAL</span> — For enterprise software development, multi-cloud posture, cybersecurity, AI Gateway, and hiring engineering talent!
              </span>
            ) : (
              <span>{scriptSteps[currentStep].text}</span>
            )}
          </p>

          {/* Browser Autoplay Prompt if audio restricted */}
          {!hasStartedAudio && (
            <div className="mt-3 pt-3 border-t border-slate-800">
              <button
                onClick={playSequence}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/30 transition-all hover:scale-105"
              >
                <Play className="w-3.5 h-3.5 fill-slate-950" />
                <span>Click to Listen with Voice Guide</span>
              </button>
            </div>
          )}

          {/* Pointer tail */}
          <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-5 h-5 bg-slate-900 border-r-2 border-b-2 border-cyan-400/70 rotate-45" />
        </div>
      </div>
    </div>
  );
};
