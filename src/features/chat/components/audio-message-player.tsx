"use client";

import { Mic, Pause, Play } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { formatAudioDuration } from "@/features/chat/lib/audio-utils";
import { cn } from "@/lib/utils";

type AudioMessagePlayerProps = {
  audioUrl?: string;
  durationSeconds?: number;
  isCurrentUser?: boolean;
};

const waveformHeights = [8, 14, 20, 12, 18, 24, 10, 16, 22, 13, 19, 9, 17, 23, 12, 18, 14, 8];

export function AudioMessagePlayer({
  audioUrl,
  durationSeconds = 0,
  isCurrentUser = false,
}: AudioMessagePlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const safeDuration = Math.max(1, durationSeconds);
  const progress = Math.min(1, elapsedSeconds / safeDuration);
  const playedBars = Math.round(progress * waveformHeights.length);

  useEffect(() => {
    if (audioUrl || !isPlaying) return;

    const intervalId = window.setInterval(() => {
      setElapsedSeconds((current) => {
        if (current + 0.25 >= safeDuration) {
          window.clearInterval(intervalId);
          setIsPlaying(false);
          return 0;
        }
        return current + 0.25;
      });
    }, 250);

    return () => window.clearInterval(intervalId);
  }, [audioUrl, isPlaying, safeDuration]);

  const displayedDuration = useMemo(
    () =>
      formatAudioDuration(
        isPlaying || elapsedSeconds > 0
          ? Math.floor(elapsedSeconds)
          : durationSeconds
      ),
    [durationSeconds, elapsedSeconds, isPlaying]
  );

  async function togglePlayback() {
    if (!audioUrl) {
      setIsPlaying((current) => !current);
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }

  return (
    <div className="min-w-[210px] max-w-[250px]">
      {audioUrl ? (
        <audio
          ref={audioRef}
          src={audioUrl}
          onTimeUpdate={(event) => setElapsedSeconds(event.currentTarget.currentTime)}
          onEnded={() => {
            setIsPlaying(false);
            setElapsedSeconds(0);
          }}
          className="hidden"
        />
      ) : null}

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? "Mettre en pause" : "Lire le message vocal"}
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-full text-white transition",
            isCurrentUser
              ? "bg-ivogo-black hover:bg-slate-800"
              : "bg-ivogo-orange hover:bg-orange-500"
          )}
        >
          {isPlaying ? (
            <Pause className="size-4 fill-current" aria-hidden="true" />
          ) : (
            <Play className="ml-0.5 size-4 fill-current" aria-hidden="true" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex h-7 items-center gap-[2px]">
            {waveformHeights.map((height, index) => (
              <span
                key={`${height}-${index}`}
                className={cn(
                  "w-[3px] rounded-full transition-colors",
                  index < playedBars ? "bg-ivogo-orange" : "bg-slate-300"
                )}
                style={{ height }}
              />
            ))}
          </div>
          <div className="mt-0.5 flex items-center justify-between text-[10px] text-slate-500">
            <span>{displayedDuration}</span>
            <span className="flex items-center gap-1">
              <Mic className="size-3" aria-hidden="true" />
              Vocal
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
