"use client";

import { useEffect, useRef, useState } from "react";
import {
  Volume2,
  VolumeX,
} from "lucide-react";

import { AnimatedThemeToggler } from "./ui/animated-theme-toggler";

export function Navbar() {
  const [currentTime, setCurrentTime] = useState("");
  const [isMuted, setIsMuted] = useState(true);

  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      setCurrentTime(
        `${now.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        })}  ${now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })}`
      );
    };

    updateTime();

    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.loop = true;
    audio.muted = true;
    audio.volume = 0.5;

    audio.play().catch(() => {
    });

  }, []);

  // MUTE / UNMUTE
  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    const nextMuted = !isMuted;

    if (!nextMuted) {
      try {
        await audio.play();
      } catch {
        return;
      }
    }

    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/music.mp3"
        loop
        autoPlay
        muted
        preload="auto"
      />

      <header
        className="
          fixed inset-x-0 top-0 z-[100]
          flex h-[34px] select-none items-center justify-between
          border-b border-black/5
          bg-[#f5f5f5] px-[18px]
          text-[#252525]
          transition-colors duration-300

          dark:border-white/[0.06]
          dark:bg-[#171717]
          dark:text-white
        "
      >
        <div className="flex items-center gap-[7px]">
          <button
            aria-label="Current workspace"
            className="
              flex h-[9px] w-[35px] items-center justify-center
              rounded-full bg-[#333333]
              transition hover:bg-black
              dark:bg-[#eeeeee]
              dark:hover:bg-white
            "
          >
            <span
              className="
                h-[9px] w-[23px] rounded-full
                bg-[#333333]
                dark:bg-[#eeeeee]
              "
            />
          </button>

          <span className="h-[9px] w-[9px] rounded-full bg-[#999999] dark:bg-[#777777]" />
        </div>

        <div
          className="
            absolute left-1/2 -translate-x-1/2
            whitespace-nowrap text-[14px]
            tracking-[0.1px]
            text-[#252525]
            dark:text-[#eeeeee]
          "
        >
          {currentTime}
        </div>

        <div className="ml-auto flex items-center gap-[15px]">

          <AnimatedThemeToggler
            aria-label="Toggle theme"
            variant="diamond"
            className="
              flex size-7 items-center justify-center
              text-[#252525]
              dark:text-white
            "
          />

          <button
            onClick={toggleMusic}
            aria-label={isMuted ? "Unmute music" : "Mute music"}
            aria-pressed={!isMuted}
            title={isMuted ? "Unmute music" : "Mute music"}
            className="
              flex items-center justify-center
              text-[#252525]
              transition-colors hover:text-black
              dark:text-[#eeeeee]
              dark:hover:text-white
            "
          >
            {isMuted ? (
              <VolumeX size={19} strokeWidth={2.1} />
            ) : (
              <Volume2 size={19} strokeWidth={2.1} />
            )}
          </button>

        </div>
      </header>
    </>
  );
}
