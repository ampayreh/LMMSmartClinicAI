// LMM icon set: 24 line icons from the Lynda Michelle Medical Centre brand book.
// One file replaces all 48 SVGs. Icons draw in currentColor, so:
//   on light (cream/white) grounds use className="text-[#0E4F55]"  (teal-700)
//   on teal grounds use className="text-white"                      (reversed)
// Construction: 24x24 grid, 2px stroke, round caps and joins, no fills.
// Show at 24px, or 20px beside body text. Always pair with a text label.
//
// Usage: <LmmIcon name="antenatal" className="text-[#0E4F55]" />
//        <LmmIcon name="phone" size={20} className="text-white" />

import type { SVGProps } from "react";

const paths = {
  // Services
  lab: <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3M7.5 15h9" />,
  delivery: (
    <>
      <circle cx="12" cy="13" r="8" />
      <path d="M12 5c0-2 2.5-2.2 2.5-.6" />
      <path d="M9.5 16a3 3 0 0 0 5 0" />
      <circle cx="9.5" cy="12" r="0.6" />
      <circle cx="14.5" cy="12" r="0.6" />
    </>
  ),
  antenatal: (
    <>
      <circle cx="12" cy="4" r="2" />
      <path d="M9.5 21v-4H8.5v-5A3.5 3.5 0 0 1 12 8.5a3.2 3.2 0 0 1 2.4 1.1C16.6 10.4 18 12.2 18 14.3 18 16 16.6 17 14.5 17H14.5v4" />
    </>
  ),
  immunisation: (
    <g transform="rotate(45 12 12)">
      <rect x="9.5" y="6" width="5" height="10" rx="1" />
      <path d="M12 16v6M9.5 2h5M12 2v4M9.5 9.5h2.5M9.5 12.5h2.5" />
    </g>
  ),
  pharmacy: (
    <>
      <rect x="8" y="3" width="8" height="4" rx="1" />
      <rect x="6" y="7" width="12" height="14" rx="2" />
      <path d="M12 11v6M9 14h6" />
    </>
  ),
  "post-abortion-care": (
    <>
      <path d="M12 20s-8-4.9-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.1 12 20 12 20z" />
      <path d="M12 10.5v5M9.5 13h5" />
    </>
  ),
  outpatient: (
    <>
      <path d="M5 3h2M13 3h2M6 3v6a4 4 0 0 0 8 0V3" />
      <path d="M10 13v2a5 5 0 0 0 10 0v-2.5" />
      <circle cx="20" cy="10.5" r="2" />
    </>
  ),
  ultrasound: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M9 20h6M12 16v4" />
      <path d="M12 7l-3.5 5.5a4.3 4.3 0 0 0 7 0z" />
    </>
  ),
  "family-planning": (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
      <path d="M12 18.5s-3.5-2-3.5-4.2A1.8 1.8 0 0 1 12 13.6a1.8 1.8 0 0 1 3.5.7c0 2.2-3.5 4.2-3.5 4.2z" />
    </>
  ),

  // Contact and visits
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  location: (
    <>
      <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),

  // General care
  heart: <path d="M12 20s-8-4.9-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.1 12 20 12 20z" />,
  "medical-cross": <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" />,
  medicine: (
    <>
      <path d="M10.5 3.5a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7-7z" />
      <path d="M7 10l7 7" />
    </>
  ),

  // Navigation
  "arrow-right": <path d="M5 12h14M13 6l6 6-6 6" />,

  // Status (pair with the matching status colour and a word)
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6" />
      <circle cx="12" cy="7.5" r="0.6" />
    </>
  ),
  success: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l2.5 2.5L16 9.5" />
    </>
  ),
  warning: (
    <>
      <path d="M12 3l10 18H2z" />
      <path d="M12 10v5" />
      <circle cx="12" cy="18" r="0.6" />
    </>
  ),
  error: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 9l6 6M15 9l-6 6" />
    </>
  ),
} as const;

export type LmmIconName = keyof typeof paths;

export const lmmIconNames = Object.keys(paths) as LmmIconName[];

type LmmIconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  name: LmmIconName;
  size?: number;
  /** Accessible label. Leave empty when a visible text label sits next to the icon. */
  title?: string;
};

export function LmmIcon({ name, size = 24, title, ...props }: LmmIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {paths[name]}
    </svg>
  );
}

export default LmmIcon;
