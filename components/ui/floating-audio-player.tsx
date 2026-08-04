"use client";

import { useRef, useState } from "react";
import { Play, Pause } from "lucide-react";

/**
 * Fixed floating audio player dock at the bottom of the viewport.
 * NEW FEATURE: Real HTML5 audio with play/pause, track info, and animated equalizer.
 *
 * Based on arsaludin.my.id reference floating bottom audio player.
 */
export default function FloatingAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {
        // Autoplay blocked — user needs to interact first
      });
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-full max-w-sm px-4">
      <audio
        ref={audioRef}
        src="https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3"
        loop
        preload="none"
      />
      <div className="audio-player-dock">
        <div className="flex items-center gap-3">
          <button
            onClick={togglePlay}
            className="w-8 h-8 rounded-full bg-[var(--ink)] text-[var(--bg)] flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
            aria-label={isPlaying ? "Pause audio" : "Play audio"}
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5 ml-0.5" />
            )}
          </button>
          <div>
            <span className="text-xs font-bold text-[var(--ink)] block">
              Background Vibe
            </span>
            <span className="text-[10px] text-[var(--ink-soft)] block">
              Chill Lofi Beats
            </span>
          </div>
        </div>

        {/* Animated Equalizer Bars */}
        <div className="flex items-end gap-[3px] h-4">
          {[40, 80, 50, 100, 60, 85, 45].map((h, i) => (
            <span
              key={i}
              className={`w-[3px] rounded-full transition-all duration-300 ${
                isPlaying
                  ? "bg-[var(--primary)] animate-equalizer"
                  : "h-1 bg-[var(--ink-soft)]/30"
              }`}
              style={{
                animationDelay: isPlaying ? `${i * 0.12}s` : undefined,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
