"use client";

import { useEffect, useState } from "react";

interface ClockData {
  label: string;
  timezone: string;
  abbrev: string;
}

const clocks: ClockData[] = [
  { label: "WASHINGTON D.C.", timezone: "America/New_York", abbrev: "EST" },
  { label: "UTC/ZULU", timezone: "UTC", abbrev: "Z" },
  { label: "NORAD", timezone: "America/Denver", abbrev: "MST" },
  { label: "NATO HQ", timezone: "Europe/Brussels", abbrev: "CET" },
  { label: "PACOM", timezone: "Pacific/Honolulu", abbrev: "HST" },
];

function AnalogClock({ timezone }: { timezone: string }) {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!time) return <div className="w-16 h-16 rounded-full bg-secondary/50" />;

  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hour12: false,
  });

  const parts = formatter.formatToParts(time);
  const hours = parseInt(parts.find((p) => p.type === "hour")?.value || "0");
  const minutes = parseInt(parts.find((p) => p.type === "minute")?.value || "0");
  const seconds = parseInt(parts.find((p) => p.type === "second")?.value || "0");

  const hourDeg = (hours % 12) * 30 + minutes * 0.5;
  const minuteDeg = minutes * 6;
  const secondDeg = seconds * 6;

  return (
    <div className="relative w-16 h-16">
      {/* Clock face */}
      <div className="absolute inset-0 rounded-full border-2 border-foreground/30 bg-background">
        {/* Hour markers */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-1.5 bg-foreground/50 left-1/2 -translate-x-1/2"
            style={{
              transform: `rotate(${i * 30}deg) translateX(-50%)`,
              transformOrigin: "center 32px",
            }}
          />
        ))}
        {/* Hour hand */}
        <div
          className="absolute w-1 h-4 bg-foreground rounded-full left-1/2 bottom-1/2 origin-bottom"
          style={{ transform: `translateX(-50%) rotate(${hourDeg}deg)` }}
        />
        {/* Minute hand */}
        <div
          className="absolute w-0.5 h-5 bg-foreground rounded-full left-1/2 bottom-1/2 origin-bottom"
          style={{ transform: `translateX(-50%) rotate(${minuteDeg}deg)` }}
        />
        {/* Second hand */}
        <div
          className="absolute w-px h-6 bg-accent rounded-full left-1/2 bottom-1/2 origin-bottom"
          style={{ transform: `translateX(-50%) rotate(${secondDeg}deg)` }}
        />
        {/* Center dot */}
        <div className="absolute w-1.5 h-1.5 bg-accent rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>
    </div>
  );
}

function DigitalTime({ timezone, abbrev }: { timezone: string; abbrev: string }) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      setTime(formatter.format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [timezone]);

  return (
    <div className="font-mono text-xs text-foreground/80 tracking-wider">
      {time} <span className="text-accent">{abbrev}</span>
    </div>
  );
}

export function WorldClocks() {
  return (
    <div className="flex flex-wrap justify-center gap-6 lg:gap-10">
      {clocks.map((clock) => (
        <div key={clock.label} className="flex flex-col items-center gap-2">
          <AnalogClock timezone={clock.timezone} />
          <div className="text-center">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
              {clock.label}
            </div>
            <DigitalTime timezone={clock.timezone} abbrev={clock.abbrev} />
          </div>
        </div>
      ))}
    </div>
  );
}
