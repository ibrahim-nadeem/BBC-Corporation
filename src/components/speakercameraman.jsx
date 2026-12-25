/* "e-pod" aur "e-led" aap ki existing GSAP animation use karte hain,
   is liye timeline mein koi change nahi chahiye. */

export function Podium() {
  return (
    <g transform="translate(745 321)">
      <g className="e-pod">
        <ellipse cx="0" cy="2" rx="40" ry="6" fill="#000" opacity=".4" />
        <path d="M-30 -50 L30 -50 L26 0 L-26 0 Z" fill="url(#evtWood)" />
        <polygon points="-34,-50 34,-50 30,-57 -30,-57" fill="#6a5238" />
        <rect x="-9" y="-40" width="18" height="12" rx="2" fill="#c9a55a" />

        {/* Speech dene wala banda, podium ke aage */}
        <g transform="translate(-34 4)">
          <ellipse cx="0" cy="0" rx="18" ry="4" fill="#000" opacity=".45" />
          <path d="M-10 -46 H-1 L-2 0 H-10 Z M1 -46 H10 L10 0 H2 Z" fill="#161b28" />
          <path d="M-14 -82 Q0 -90 14 -82 L12 -42 H-12 Z" fill="#2b3a55" />
          <path d="M-5 -85 L0 -66 L5 -85 Z" fill="#f4efe6" />
          <path d="M-1.5 -82 H1.5 L2.5 -69 L0 -65 L-2.5 -69 Z" fill="#8c2438" />
          <path d="M-13 -79 Q-24 -68 -26 -82" fill="none" stroke="#2b3a55" strokeWidth="6.5" strokeLinecap="round" />
          <circle cx="-26" cy="-86" r="3.5" fill="#c4966f" />
          <path d="M13 -79 Q19 -62 14 -46" fill="none" stroke="#24314a" strokeWidth="6.5" strokeLinecap="round" />
          <circle cx="0" cy="-97" r="10" fill="#c4966f" />
          <path d="M-10 -98 Q-10 -110 1 -109 Q12 -108 10 -96 Q5 -105 -10 -98 Z" fill="#1c1410" />
          <ellipse cx="2" cy="-92" rx="2.5" ry="1.8" fill="#4a1f1f" />
        </g>

        <path d="M0 -57 Q-4 -84 -18 -90" fill="none" stroke="#9a9aa6" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="-21" cy="-91" rx="3.5" ry="5" transform="rotate(65 -21 -91)" fill="#1a1a22" stroke="#c9a55a" />
        <circle className="e-live" cx="18" cy="-53" r="3" fill="#e5484d" />
      </g>
    </g>
  )
}

/* Stage par media camera man, speaker ko record kar raha hai */
export function CameraMan() {
  return (
    <g transform="translate(430 317)">
      <g className="e-led">
        <ellipse cx="18" cy="1" rx="44" ry="6" fill="#000" opacity=".45" />
        {/* Tripod */}
        <path d="M34 -64 L18 0 M34 -64 L52 0 M34 -64 L36 -4" stroke="#8a8a96" strokeWidth="3" strokeLinecap="round" />
        {/* Camera */}
        <rect x="18" y="-84" width="34" height="20" rx="3" fill="#15151c" stroke="#8a8a96" />
        <path d="M52 -81 L68 -85 V-63 L52 -67 Z" fill="#2a2a34" stroke="#8a8a96" />
        <rect x="24" y="-91" width="18" height="7" rx="2" fill="#2a2a34" />
        <circle cx="25" cy="-77" r="3" fill="#ff3b45" />
        <text x="37" y="-69" textAnchor="middle" fill="#f4efe6" fontSize="7" fontWeight="700">REC</text>
        {/* Camera man */}
        <path d="M-12 -40 H-3 L-4 0 H-12 Z M0 -40 H9 L13 0 H5 Z" fill="#1b1b23" />
        <path d="M-15 -73 Q0 -81 12 -72 L11 -36 H-14 Z" fill="#43434f" />
        <path d="M-6 -68 L4 -55 L22 -70" fill="none" stroke="#565664" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="22" cy="-71" r="3.5" fill="#c4966f" />
        <circle cx="5" cy="-85" r="9" fill="#c4966f" />
        <path d="M-5 -86 Q-4 -98 7 -96 Q14 -94 14 -89 L4 -90 L-3 -80 Z" fill="#1c1410" />
      </g>
    </g>
  )
}