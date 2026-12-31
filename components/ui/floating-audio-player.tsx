"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useLang } from "@/lib/preferences";
import { ui } from "@/lib/ui-text";

export default function FloatingAudioPlayer() {
  const { t } = useLang();
  const audio = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  function toggle() {
    if (isPlaying) audio.current?.pause();
    else audio.current?.play().catch(() => setIsPlaying(false));
  }

  return (
    <div className="audio-player">
      <audio
        ref={audio}
        src="https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3"
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      <button type="button" onClick={toggle} aria-label={t(isPlaying ? ui.pause : ui.play)} title={t(isPlaying ? ui.pause : ui.play)} className="audio-button">
        {isPlaying ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="ml-0.5 size-4" />}
      </button>
    </div>
  );
}
