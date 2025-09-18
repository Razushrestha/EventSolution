"use client";

import { useEffect, useState } from "react";

function getRemaining(target: Date) {
  const total = +target - +new Date();
  const seconds = Math.max(0, Math.floor((total / 1000) % 60));
  const minutes = Math.max(0, Math.floor((total / 1000 / 60) % 60));
  const hours = Math.max(0, Math.floor((total / (1000 * 60 * 60)) % 24));
  const days = Math.max(0, Math.floor(total / (1000 * 60 * 60 * 24)));
  return { total, days, hours, minutes, seconds };
}

export default function Countdown({ date }: { date: string }) {
  const [time, setTime] = useState(getRemaining(new Date(date)));

  useEffect(() => {
    const id = setInterval(() => setTime(getRemaining(new Date(date))), 1000);
    return () => clearInterval(id);
  }, [date]);

  const box = (label: string, value: number) => (
    <div className="px-3 py-2 rounded-md bg-white/70 dark:bg-white/10 border border-gray-200/60 dark:border-white/10 text-center min-w-16">
      <div className="text-xl font-bold">{value.toString().padStart(2, "0")}</div>
  <div className="text-sm uppercase tracking-wider text-[var(--content-text)] dark:text-gray-400">{label}</div>
    </div>
  );

  return (
    <div aria-live="polite" className="flex items-center gap-2">
      {box("Days", time.days)}
      {box("Hours", time.hours)}
      {box("Mins", time.minutes)}
      {box("Secs", time.seconds)}
    </div>
  );
}
