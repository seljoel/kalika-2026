import { useState, useEffect } from 'react';

const FEST_START = new Date('2026-09-25T14:30:00+05:30').getTime();
const FEST_END = new Date('2026-09-27T22:00:00+05:30').getTime();

type FestPhase = 'pre' | 'live' | 'post';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getPhase(): FestPhase {
  const now = Date.now();
  if (now < FEST_START) return 'pre';
  if (now <= FEST_END) return 'live';
  return 'post';
}

function getTimeLeft(): TimeLeft {
  const diff = Math.max(0, FEST_START - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function getLiveElapsed(): TimeLeft {
  const diff = Math.max(0, Date.now() - FEST_START);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function FlipUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-kalika-gold/20 bg-kalika-surface font-serif text-xl font-bold text-kalika-gold shadow-lg shadow-kalika-gold/5 sm:h-20 sm:w-20 sm:text-3xl">
          {String(value).padStart(2, '0')}
        </div>
        {/* split line */}
        <div className="absolute left-0 right-0 top-1/2 h-px bg-kalika-bg/50" />
      </div>
      <span className="mt-2 text-[9px] font-medium uppercase tracking-widest text-kalika-gold sm:text-xs">
        {label}
      </span>
    </div>
  );
}

function Separator() {
  return (
    <div className="flex flex-col items-center justify-center gap-1.5 px-0.5 sm:px-1">
      <div className="h-1.5 w-1.5 rounded-full bg-kalika-gold/60" />
      <div className="h-1.5 w-1.5 rounded-full bg-kalika-gold/60" />
    </div>
  );
}

/** Exported so HomePage can use it for conditional rendering */
export function useFestPhase(): FestPhase {
  const [phase, setPhase] = useState<FestPhase>(getPhase);
  useEffect(() => {
    const interval = setInterval(() => setPhase(getPhase()), 1000);
    return () => clearInterval(interval);
  }, []);
  return phase;
}

export default function CountdownTimer() {
  const phase = useFestPhase();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft);
  const [elapsed, setElapsed] = useState<TimeLeft>(getLiveElapsed);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft());
      setElapsed(getLiveElapsed());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // ─── Post-fest ───
  if (phase === 'post') {
    return (
      <div className="flex flex-col items-center gap-3">
        <div className="rounded-full border border-kalika-cream/20 bg-kalika-cream/5 px-6 py-3">
          <span className="text-sm font-semibold uppercase tracking-widest text-kalika-cream/60">
            🎉 Fest Concluded
          </span>
        </div>
        <p className="text-xs text-kalika-cream/90">
          Thank you for being part of KALIKA 2026!
        </p>
      </div>
    );
  }

  // ─── Live ───
  if (phase === 'live') {
    return (
      <div className="flex flex-col items-center gap-4">
        {/* <div className="flex items-center gap-3 rounded-full border border-green-500/30 bg-green-500/10 px-6 py-3">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
          </span>
          <span className="text-sm font-semibold uppercase tracking-widest text-green-400">
            Festival is Live
          </span>
        </div> */}
        <div className="flex items-center gap-1 sm:gap-2 justify-center">
          <FlipUnit value={elapsed.days} label="Days" />
          <Separator />
          <FlipUnit value={elapsed.hours} label="Hours" />
          <Separator />
          <FlipUnit value={elapsed.minutes} label="Mins" />
          <Separator />
          <FlipUnit value={elapsed.seconds} label="Secs" />
        </div>
        <p className="text-[10px] uppercase tracking-widest text-kalika-cream/80">elapsed since kick-off</p>
      </div>
    );
  }

  // ─── Pre-fest countdown ───
  return (
    <div className="flex items-center gap-1 sm:gap-2 justify-center">
      <FlipUnit value={timeLeft.days} label="Days" />
      <Separator />
      <FlipUnit value={timeLeft.hours} label="Hours" />
      <Separator />
      <FlipUnit value={timeLeft.minutes} label="Mins" />
      <Separator />
      <FlipUnit value={timeLeft.seconds} label="Secs" />
    </div>
  );
}
