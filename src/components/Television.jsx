import Screen from "./Screen";

export default function Television({ channel, active }) {
  return (
    <div className="tv">
      <svg viewBox="0 0 320 300" aria-hidden="true">
        <defs>
          <pattern id="tv-dots" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
            <circle cx="2" cy="2" r="1.15" fill="#8b8378" opacity=".5" />
          </pattern>
          <linearGradient id="tv-shell" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4a433d" />
            <stop offset=".3" stopColor="#211c19" />
            <stop offset="1" stopColor="#0c0908" />
          </linearGradient>
        </defs>
        <rect width="320" height="300" rx="7" fill="url(#tv-shell)" />
        <rect width="320" height="300" rx="7" fill="url(#tv-dots)" />
        <path d="M16 18H304L292 238H28Z" fill="#0b0908" />
        <path d="M16 18L28 238 38 228 32 32Z" fill="#6c6359" opacity=".55" />
        <path d="M28 238H292L284 228H38Z" fill="#9b9184" opacity=".5" />
        <path d="M4 252H316" stroke="#000" strokeWidth="3" />
        <rect x="16" y="264" width="82" height="22" fill="#0b0908" />
        <rect x="112" y="264" width="96" height="22" fill="#0b0908" />
        <rect x="222" y="264" width="82" height="22" fill="#0b0908" />
        <path d="M22 270h70M22 275h70M22 280h70M228 270h70M228 275h70M228 280h70" stroke="#5a5149" strokeWidth="1.5" />
        <circle cx="198" cy="275" r="3" fill="#ff3b1f" />
      </svg>
      <Screen channel={channel} active={active} />
    </div>
  );
}
