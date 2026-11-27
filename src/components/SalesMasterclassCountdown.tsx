"use client";

import React, { useEffect, useState } from "react";
import Counter from "@/components/animations/Counter";

// Saturday, 5 December 2026 — 10:00 AM WAT (Lagos, Nigeria UTC+1)
const TARGET_TIMESTAMP = new Date("2026-12-05T10:00:00+01:00").getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  hasStarted: boolean;
}

function getTimeLeft(): TimeLeft {
  const diff = TARGET_TIMESTAMP - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, hasStarted: true };
  }
  const totalMinutes = Math.floor(diff / (1000 * 60));
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;
  return { days, hours, minutes, hasStarted: false };
}

export default function SalesMasterclassCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    hasStarted: false,
  });
  const [fontSize, setFontSize] = useState<number>(36);

  useEffect(() => {
    const syncSize = () => {
      if (window.innerWidth < 400) {
        setFontSize(26);
      } else if (window.innerWidth < 640) {
        setFontSize(32);
      } else {
        setFontSize(42);
      }
    };

    syncSize();
    window.addEventListener("resize", syncSize);

    // Trigger immediate odometer roll-up on mount, then tick every second
    const kickOff = setTimeout(() => {
      setTimeLeft(getTimeLeft());
    }, 120);

    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => {
      clearTimeout(kickOff);
      clearInterval(interval);
      window.removeEventListener("resize", syncSize);
    };
  }, []);

  const dayPlaces = timeLeft.days >= 100 ? [100, 10, 1] : [10, 1];

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="rounded-2xl sm:rounded-3xl bg-[#071530]/90 border border-white/15 px-4 sm:px-7 py-5 sm:py-6 shadow-[0_18px_45px_-12px_rgba(0,0,0,0.55)] backdrop-blur-md">
        <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-cyan-300 text-center mb-4">
          {timeLeft.hasStarted
            ? "Masterclass Session Live — Saturday, 5 December 2026"
            : "Countdown to Saturday, 5 December 2026"}
        </p>

        <div className="flex items-center justify-center gap-2.5 sm:gap-5">
          {/* DAYS LEFT */}
          <div className="flex flex-col items-center">
            <div className="rounded-xl sm:rounded-2xl bg-[#0b1f45] border border-blue-400/25 px-2.5 sm:px-4 py-2 sm:py-2.5 shadow-inner">
              <Counter
                value={timeLeft.days}
                places={dayPlaces}
                fontSize={fontSize}
                padding={8}
                gap={2}
                horizontalPadding={4}
                textColor="#ffffff"
                fontWeight={900}
                gradientHeight={10}
                gradientFrom="rgba(11, 31, 69, 0.96)"
                gradientTo="transparent"
              />
            </div>
            <span className="mt-2 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.16em] text-blue-200/90">
              Days Left
            </span>
          </div>

          <span
            className="text-2xl sm:text-4xl font-black text-white/35 -mt-6 select-none"
            aria-hidden="true"
          >
            :
          </span>

          {/* HOURS */}
          <div className="flex flex-col items-center">
            <div className="rounded-xl sm:rounded-2xl bg-[#0b1f45] border border-blue-400/25 px-2.5 sm:px-4 py-2 sm:py-2.5 shadow-inner">
              <Counter
                value={timeLeft.hours}
                places={[10, 1]}
                fontSize={fontSize}
                padding={8}
                gap={2}
                horizontalPadding={4}
                textColor="#ffffff"
                fontWeight={900}
                gradientHeight={10}
                gradientFrom="rgba(11, 31, 69, 0.96)"
                gradientTo="transparent"
              />
            </div>
            <span className="mt-2 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.16em] text-blue-200/90">
              Hours
            </span>
          </div>

          <span
            className="text-2xl sm:text-4xl font-black text-white/35 -mt-6 select-none"
            aria-hidden="true"
          >
            :
          </span>

          {/* MINUTES */}
          <div className="flex flex-col items-center">
            <div className="rounded-xl sm:rounded-2xl bg-[#0b1f45] border border-blue-400/25 px-2.5 sm:px-4 py-2 sm:py-2.5 shadow-inner">
              <Counter
                value={timeLeft.minutes}
                places={[10, 1]}
                fontSize={fontSize}
                padding={8}
                gap={2}
                horizontalPadding={4}
                textColor="#ffffff"
                fontWeight={900}
                gradientHeight={10}
                gradientFrom="rgba(11, 31, 69, 0.96)"
                gradientTo="transparent"
              />
            </div>
            <span className="mt-2 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.16em] text-blue-200/90">
              Minutes
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
