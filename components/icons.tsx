import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type IconName =
  | "review"
  | "test"
  | "challenge"
  | "trip"
  | "guest"
  | "backstage"
  | "tv"
  | "vod"
  | "social"
  | "camera"
  | "play"
  | "send"
  | "at"
  | "menu"
  | "close"
  | "check";

const paths: Record<IconName, ReactNode> = {
  review: (
    <>
      <circle cx="10.5" cy="10.5" r="5.5" />
      <path d="M14.5 14.5 20 20" />
      <path d="M8 10.5h5" />
    </>
  ),
  test: (
    <>
      <path d="M5 16a7 7 0 0 1 14 0" />
      <path d="M12 16 16.2 11" />
      <circle cx="12" cy="16" r="1" />
    </>
  ),
  challenge: (
    <>
      <path d="M6 20V4" />
      <path d="M6 5h10l-2.2 3.5L16 12H6" />
    </>
  ),
  trip: (
    <>
      <path d="M3 18h18" />
      <path d="M8 18 12 6l4 12" />
      <path d="M12 9.5v2.5" />
    </>
  ),
  guest: (
    <>
      <circle cx="12" cy="8" r="3" />
      <path d="M6 19c1.4-3 3.4-4.2 6-4.2S16.6 16 18 19" />
    </>
  ),
  backstage: (
    <>
      <path d="M4 9h16v10H4z" />
      <path d="m4 9 2.2-4h11.6L20 9" />
      <path d="m8 5 1.6 4M14 5l1.6 4" />
    </>
  ),
  tv: (
    <>
      <rect x="3.5" y="6" width="17" height="11" rx="1.2" />
      <path d="M9 20.5h6" />
    </>
  ),
  vod: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1.2" />
      <path d="M11 9.2 16 12l-5 2.8z" />
    </>
  ),
  social: (
    <>
      <circle cx="6" cy="12" r="2" />
      <circle cx="17" cy="7" r="2" />
      <circle cx="17" cy="17" r="2" />
      <path d="m8 11 7-3M8 13l7 3" />
    </>
  ),
  camera: (
    <>
      <rect x="3.5" y="7" width="17" height="12" rx="2" />
      <circle cx="12" cy="13" r="3" />
      <path d="m9 7 1-2h4l1 2" />
    </>
  ),
  play: <path d="M9 7.2 17 12 9 16.8z" />,
  send: <path d="M4 12 20 5l-6 15-2.2-6.4z" />,
  at: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M15.2 12.2V14a2 2 0 0 0 4 0v-2a7.2 7.2 0 1 0-2.8 5.7" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6 18 18M18 6 6 18" />,
  check: <path d="M5 12.5 9.2 17 19 7" />,
};

export function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={cn("size-6", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

export function CarMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 148 40"
      aria-hidden="true"
      focusable="false"
      className={cn("h-7 w-28 text-brand", className)}
      fill="none"
    >
      <path
        d="M8 27c8-1 14-8 22-11 6-2 14-3 24-3h18c8 0 14 2 20 6l10 8H132"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M18 27h112"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle cx="42" cy="27" r="5.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="108" cy="27" r="5.2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
