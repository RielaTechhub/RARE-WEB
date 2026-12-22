const back = "M470 880C390 640 128 470 128 238C128 118 196 62 284 62H310";
const front = "M284 62C372 62 440 118 440 238C440 470 178 640 98 880";

/** The logo's ribbon, redrawn large and cropped as the site's one picture. */
export function Ribbon({ tone }: { tone: "bright" | "pale" }) {
  const c = tone === "bright" ? { front: "#d482af", back: "#ad5889", shade: "#7d3463" } : { front: "#f0dfec", back: "#e6cde0", shade: "#d8bad0" };
  const id = `ribbon-${tone}`;
  return (
    <svg viewBox="0 0 560 900" aria-hidden="true" fill="none" strokeWidth="104">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="110" x2="0" y2="360"><stop stopColor={c.front} /><stop offset="1" stopColor={c.back} /></linearGradient>
        <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x="0" y="300" width="560" height="600"><path d={back} stroke="#fff" /></mask>
      </defs>
      <path d={back} stroke={`url(#${id})`} />
      <g mask={`url(#${id}-m)`}><path d={front} stroke={c.shade} transform="translate(-30 -6)" /></g>
      <path d={front} stroke={c.front} />
    </svg>
  );
}
