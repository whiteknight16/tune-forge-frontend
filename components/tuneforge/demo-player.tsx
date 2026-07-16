"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const BAR_COUNT = 44;

/**
 * Bar heights are derived, not random: the server and client must agree or
 * React reports a hydration mismatch. The envelope swells then settles, so the
 * shape reads as a song rather than noise.
 */
const BARS = Array.from({ length: BAR_COUNT }, (_, i) => {
  const t = i / (BAR_COUNT - 1);
  const envelope = 0.35 + 0.65 * Math.sin(Math.PI * Math.min(1, t * 1.15));
  const detail = 0.55 + 0.45 * Math.abs(Math.sin(i * 1.9) * Math.cos(i * 0.6));
  return Math.max(0.14, Math.min(1, envelope * detail));
});

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function DemoPlayer({
  src,
  prompt,
  tags,
}: {
  src: string;
  prompt: string;
  tags: string[];
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);

  const progress = duration > 0 ? current / duration : 0;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => setCurrent(audio.currentTime);
    const onLoaded = () => setDuration(audio.duration);
    const onEnded = () => {
      setPlaying(false);
      setCurrent(0);
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("ended", onEnded);

    // Metadata may already be there if the browser cached the file.
    if (audio.readyState >= 1) setDuration(audio.duration);

    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      void audio.play();
      setPlaying(true);
    } else {
      audio.pause();
      setPlaying(false);
    }
  }, []);

  const seekTo = useCallback(
    (ratio: number) => {
      const audio = audioRef.current;
      if (!audio || !duration) return;
      const next = Math.min(Math.max(ratio, 0), 1) * duration;
      audio.currentTime = next;
      setCurrent(next);
    },
    [duration]
  );

  return (
    <figure className="rounded-xl border bg-card p-5 sm:p-6">
      {/* Input */}
      <figcaption>
        <span className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Prompt
        </span>
        <p className="mt-2 font-display text-lg font-semibold tracking-tight text-balance">
          &ldquo;{prompt}&rdquo;
        </p>
      </figcaption>

      <Separator className="my-5" />

      {/* Output */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Song
        </span>
        <div className="flex flex-wrap justify-end gap-1.5">
          {tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="rounded-full">
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <Button
          size="icon"
          onClick={toggle}
          aria-label={playing ? "Pause the example song" : "Play the example song"}
          className="size-10 shrink-0 rounded-full"
        >
          {playing ? (
            <Pause className="size-4 fill-current" />
          ) : (
            <Play className="size-4 translate-x-px fill-current" />
          )}
        </Button>

        {/* The waveform is the scrubber — no separate progress bar. */}
        <div
          ref={trackRef}
          role="slider"
          tabIndex={0}
          aria-label="Seek within the example song"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(current)}
          aria-valuetext={`${formatTime(current)} of ${formatTime(duration)}`}
          onPointerDown={(e) => {
            const track = trackRef.current;
            if (!track) return;
            const { left, width } = track.getBoundingClientRect();
            seekTo((e.clientX - left) / width);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              seekTo((current + 1) / duration);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              seekTo((current - 1) / duration);
            } else if (e.key === " " || e.key === "Enter") {
              e.preventDefault();
              toggle();
            }
          }}
          className="flex h-14 flex-1 cursor-pointer items-center gap-0.5 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {BARS.map((height, i) => {
            const played = i / BAR_COUNT <= progress;
            return (
              <span
                key={i}
                style={{
                  height: `${Math.round(height * 100)}%`,
                  animationDelay: `${120 + i * 14}ms`,
                }}
                className={cn(
                  "flex-1 animate-forge rounded-full transition-colors duration-150",
                  played
                    ? "bg-linear-to-b from-brand-from to-brand-to"
                    : "bg-muted-foreground/25"
                )}
              />
            );
          })}
        </div>

        <span className="w-9 shrink-0 text-right text-xs tabular-nums text-muted-foreground">
          {formatTime(duration)}
        </span>
      </div>

      <audio ref={audioRef} src={src} preload="metadata" />
    </figure>
  );
}
