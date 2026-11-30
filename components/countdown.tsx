"use client";

import { useEffect, useState } from "react";

type Parts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

type CountdownProps = {
  targetIso: string;
  label: string;
  prefix: string;
  units: {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
  };
  expiredLabel: string;
};

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

function remaining(targetIso: string, now: number): Parts | "invalid" | "expired" {
  const target = new Date(targetIso).getTime();
  if (Number.isNaN(target)) {
    return "invalid";
  }
  const diff = target - now;
  if (diff <= 0) {
    return "expired";
  }
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

export function Countdown({
  targetIso,
  label,
  prefix,
  units,
  expiredLabel,
}: CountdownProps) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const state = now === null ? null : remaining(targetIso, now);
  const cells =
    state && state !== "expired" && state !== "invalid"
      ? [
          { key: "days", value: state.days, unit: units.days },
          { key: "hours", value: state.hours, unit: units.hours },
          { key: "minutes", value: state.minutes, unit: units.minutes },
          { key: "seconds", value: state.seconds, unit: units.seconds },
        ]
      : [
          { key: "days", value: null, unit: units.days },
          { key: "hours", value: null, unit: units.hours },
          { key: "minutes", value: null, unit: units.minutes },
          { key: "seconds", value: null, unit: units.seconds },
        ];

  if (state === "invalid") {
    return (
      <p className="text-sm text-muted-foreground">
        تاریخ رونمایی در تنظیمات سایت قابل خواندن نیست.
      </p>
    );
  }

  if (state === "expired") {
    return (
      <p role="status" className="max-w-sm text-sm leading-7 text-muted-foreground">
        {expiredLabel}
      </p>
    );
  }

  return (
    <div>
      <p className="sr-only">
        {prefix} {label}
      </p>
      <p className="mb-3 text-sm text-muted-foreground">
        <time dateTime={targetIso}>
          {prefix} {label}
        </time>
      </p>
      <div aria-hidden="true" className="grid grid-cols-4 gap-2">
        {cells.map((cell) => (
          <div
            key={cell.key}
            className="border border-white/10 bg-white/[0.04] px-1 py-3 text-center"
          >
            <div
              dir="ltr"
              className="font-display text-3xl leading-none font-bold italic tabular-nums sm:text-4xl"
            >
              {cell.value === null ? "––" : pad(cell.value)}
            </div>
            <div className="mt-2 text-xs text-muted-foreground">{cell.unit}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
