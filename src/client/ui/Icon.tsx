import type { ReactNode } from "react";

export type IconName = "board" | "card" | "chart" | "club" | "computer" | "diamond" | "lightbulb" | "trophy";

const drawings: Record<IconName, ReactNode> = {
  board: <>
    <rect x="3.5" y="8" width="17" height="12" rx="2" />
    <path d="M6.5 12.2h11M6.5 16.2h11" />
    <circle cx="7" cy="12.2" r=".65" /><circle cx="10.5" cy="12.2" r=".65" /><circle cx="14" cy="12.2" r=".65" /><circle cx="17.5" cy="12.2" r=".65" />
    <circle cx="7" cy="16.2" r=".65" /><circle cx="10.5" cy="16.2" r=".65" /><circle cx="14" cy="16.2" r=".65" /><circle cx="17.5" cy="16.2" r=".65" />
    <path d="M10.5 18v-5.8m-1.2 0a1.2 1.2 0 1 1 2.4 0 1.2 1.2 0 0 1-2.4 0Zm7 5.8v-3.8m-1.2 0a1.2 1.2 0 1 1 2.4 0 1.2 1.2 0 0 1-2.4 0Z" />
  </>,
  card: <>
    <path d="M7 3.5h9.5a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z" />
    <path d="m11.75 8.3 2.1 2.5-2.1 2.5-2.1-2.5 2.1-2.5Z" fill="currentColor" stroke="none" />
    <path d="M7.5 5.8h1.7m6.7 12.4h-1.7" strokeWidth="1.2" />
  </>,
  chart: <>
    <path d="M4 19.5V5m0 14.5h16" />
    <path d="M7.5 16v-4h3v4m2.5 0V8h3v8m2.5 0v-6h3v6" transform="translate(-1 0)" />
    <path d="m6.5 9 3-2.5 3 1.5 5-4" />
  </>,
  club: <path d="M12 3.6a4.1 4.1 0 0 0-4.1 4.1c0 .5.1 1 .3 1.5a4.2 4.2 0 1 0 3.8 7.3 4.2 4.2 0 1 0 3.8-7.3c.2-.5.3-1 .3-1.5A4.1 4.1 0 0 0 12 3.6ZM12 16.3l-1.2 4.1m-2.3 0h7" fill="currentColor" stroke="none" />,
  computer: <>
    <rect x="3.5" y="4.5" width="17" height="12" rx="2" />
    <path d="M8.5 20h7m-3.5-3.5V20M7.5 9h9m-9 3h5" />
  </>,
  diamond: <path d="m12 3.5 7 8.5-7 8.5L5 12l7-8.5Z" />,
  lightbulb: <>
    <path d="M9 18h6m-5 3h4m-2-18a6.5 6.5 0 0 0-3.7 11.8c.9.6 1.4 1.4 1.5 2.2h4.4c.1-.8.6-1.6 1.5-2.2A6.5 6.5 0 0 0 12 3Z" />
    <path d="M12 6v3m-1.5 1.5L12 12l1.5-1.5" />
  </>,
  trophy: <>
    <path d="M7 4h10v5a5 5 0 0 1-10 0V4Zm0 2H4v2a4 4 0 0 0 4 4m9-6h3v2a4 4 0 0 1-4 4m-4 1v4m-4 3h8m-7-3h6" />
  </>,
};

export function Icon({ name, size = 18, className = "" }: { name: IconName; size?: number; className?: string }) {
  return <svg
    className={`ui-icon ${className}`.trim()}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >{drawings[name]}</svg>;
}
