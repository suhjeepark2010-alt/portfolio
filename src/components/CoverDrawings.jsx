// A fountain pen and an épée at the same angle, both pointing to the upper right.
// Each is drawn flat with its point at 0,0 and then rotated into place.

export function PenDrawing() {
  return (
    <svg viewBox="0 0 520 380" className="block h-auto w-full" aria-hidden="true">
      <g transform="translate(508 12) rotate(145) scale(1 -1)">
        <path
          d="M0 0C22-4 40-15 66-16V16C40 15 22 4 0 0Z"
          fill="#fbfbf9"
          stroke="#1f2024"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M2 0H42" stroke="#1f2024" strokeWidth="1.5" />
        <circle cx="45" cy="0" r="3" fill="#1f2024" />
        <path d="M66-13L138-17V17L66 13Z" fill="#5b5c62" />
        <path d="M138-19H146V19H138Z" fill="#ffd84d" />
        <path
          d="M146-19H360L580-15C596-14 604-8 604 0S596 14 580 15L360 19H146Z"
          fill="#1f2024"
        />
        <path d="M156-10H360L576-8" fill="none" stroke="#fbfbf9" strokeOpacity="0.28" strokeWidth="2" />
        <path d="M360-19V19" stroke="#5b5c62" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function EpeeDrawing() {
  return (
    <svg viewBox="0 0 520 380" className="block h-auto w-full" aria-hidden="true">
      <g transform="translate(508 12) rotate(145) scale(1 -1)">
        <path d="M8-1.5L452-5V5L8 1.5Z" fill="#c4c5cb" />
        <path d="M60 0H452" stroke="#1f2024" strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="0" y="-3" width="12" height="6" rx="1.5" fill="#fbfbf9" />
        <path d="M494-46C464-43 444-24 444 0S464 43 494 46Z" fill="#ffd84d" />
        <ellipse cx="494" cy="0" rx="7" ry="46" fill="#d6ae2b" />
        <path
          d="M498-9C520-13 540-8 560-9 572-10 580-9 584-8V8C576 10 566 11 554 10 536 9 518 13 498 9Z"
          fill="#5b5c62"
        />
        <rect x="584" y="-9" width="20" height="18" rx="3" fill="#c4c5cb" />
      </g>
    </svg>
  );
}
