/**
 * Original locally generated SVG illustrations for Blockwood Game Center
 * and all 8 registered games. Zero external assets.
 */

export function getLogoSvg() {
  return `
    <svg width="26" height="26" viewBox="0 0 64 64" aria-hidden="true">
      <polygon points="32,8 54,19 32,30 10,19" fill="#9ef01a"/>
      <polygon points="10,19 32,30 32,54 10,43" fill="#b07d4f"/>
      <polygon points="54,19 32,30 32,54 54,43" fill="#8b5e34"/>
      <polygon points="10,19 32,30 32,36 10,25" fill="#70e000"/>
      <polygon points="54,19 32,30 32,36 54,25" fill="#38b000"/>
    </svg>
  `;
}

export function getHeroSvg() {
  return `
    <svg viewBox="0 0 320 230" aria-hidden="true">
      <defs>
        <linearGradient id="bwSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#bae6fd"/>
          <stop offset="100%" stop-color="#e0f2fe"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="292" height="202" rx="26" fill="url(#bwSky)" opacity="0.22"/>
      <!-- Sun -->
      <circle cx="255" cy="54" r="22" fill="#fde047"/>
      <circle cx="255" cy="54" r="29" fill="#fde047" opacity="0.25"/>
      <!-- Cloud -->
      <g fill="#ffffff" opacity="0.9">
        <rect x="42" y="42" width="64" height="22" rx="11"/>
        <circle cx="60" cy="42" r="14"/>
        <circle cx="84" cy="40" r="16"/>
      </g>
      <!-- Floating Voxel Island -->
      <g transform="translate(55, 76)">
        <!-- Earth base -->
        <polygon points="105,65 190,105 105,145 20,105" fill="#8d5b34"/>
        <polygon points="20,105 105,145 105,122 20,82" fill="#7c4d2b"/>
        <polygon points="190,105 105,145 105,122 190,82" fill="#633c21"/>
        <!-- Grass cap -->
        <polygon points="105,40 190,80 105,120 20,80" fill="#52b788"/>
        <polygon points="20,80 105,120 105,130 20,90" fill="#40916c"/>
        <polygon points="190,80 105,120 105,130 190,90" fill="#2d6a4f"/>
        <!-- Cozy Wooden Cabin -->
        <polygon points="75,55 110,72 75,89 40,72" fill="#f59e0b"/>
        <polygon points="40,72 75,89 75,112 40,95" fill="#d97706"/>
        <polygon points="110,72 75,89 75,112 110,95" fill="#b45309"/>
        <!-- Window -->
        <polygon points="86,87 100,80 100,95 86,102" fill="#fef08a"/>
        <!-- Voxel Tree -->
        <rect x="135" y="42" width="12" height="36" fill="#7c4d2b"/>
        <polygon points="141,10 168,24 141,38 114,24" fill="#70e000"/>
        <polygon points="114,24 141,38 141,54 114,40" fill="#38b000"/>
        <polygon points="168,24 141,38 141,54 168,40" fill="#2b8a00"/>
        <!-- Flower -->
        <circle cx="52" cy="96" r="5" fill="#f43f5e"/>
        <circle cx="52" cy="96" r="2" fill="#fde047"/>
      </g>
    </svg>
  `;
}

const ART_MAP = {
  blockwood: {
    bg: "linear-gradient(135deg, #dcfce7 0%, #bae6fd 100%)",
    svg: `
      <svg viewBox="0 0 180 140" aria-hidden="true">
        <polygon points="90,26 144,53 90,80 36,53" fill="#70e000"/>
        <polygon points="36,53 90,80 90,118 36,91" fill="#9c6b43"/>
        <polygon points="144,53 90,80 90,118 144,91" fill="#78502f"/>
        <polygon points="36,53 90,80 90,91 36,64" fill="#52b788"/>
        <polygon points="144,53 90,80 90,91 144,64" fill="#40916c"/>
        <polygon points="114,14 138,26 114,38 90,26" fill="#fbbf24"/>
        <polygon points="90,26 114,38 114,52 90,40" fill="#d97706"/>
        <polygon points="138,26 114,38 114,52 138,40" fill="#b45309"/>
      </svg>`
  },
  "velocity-rush": {
    bg: "linear-gradient(135deg, #0f172a 0%, #1d4ed8 55%, #06b6d4 100%)",
    svg: `
      <svg viewBox="0 0 180 140" aria-hidden="true">
        <ellipse cx="90" cy="112" rx="68" ry="12" fill="#020617" opacity="0.45"/>
        <path d="M22 96 L158 96" stroke="#38bdf8" stroke-width="3" stroke-dasharray="8 6" opacity="0.8"/>
        <!-- Original Sleek Fictional Sports Silhouette -->
        <path d="M28 84 L44 68 L74 56 L116 56 L142 70 L154 78 L150 92 L28 92 Z" fill="#ef4444"/>
        <path d="M62 62 L112 62 L126 74 L56 74 Z" fill="#bae6fd"/>
        <path d="M26 70 L38 64 L36 78 Z" fill="#f59e0b"/>
        <rect x="34" y="80" width="108" height="4" rx="2" fill="#ffffff" opacity="0.85"/>
        <circle cx="54" cy="92" r="14" fill="#0f172a"/>
        <circle cx="54" cy="92" r="7" fill="#cbd5e1"/>
        <circle cx="128" cy="92" r="14" fill="#0f172a"/>
        <circle cx="128" cy="92" r="7" fill="#cbd5e1"/>
        <ellipse cx="148" cy="80" rx="5" ry="3" fill="#fef08a"/>
      </svg>`
  },
  "puzzle-workshop": {
    bg: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
    svg: `
      <svg viewBox="0 0 180 140" aria-hidden="true">
        <circle cx="72" cy="72" r="32" fill="#f59e0b"/>
        <circle cx="72" cy="72" r="14" fill="#fef3c7"/>
        <rect x="66" y="30" width="12" height="14" rx="3" fill="#d97706"/>
        <rect x="66" y="100" width="12" height="14" rx="3" fill="#d97706"/>
        <rect x="30" y="66" width="14" height="12" rx="3" fill="#d97706"/>
        <rect x="100" y="66" width="14" height="12" rx="3" fill="#d97706"/>
        <circle cx="122" cy="56" r="22" fill="#0ea5e9"/>
        <circle cx="122" cy="56" r="9" fill="#e0f2fe"/>
        <rect x="106" y="88" width="42" height="26" rx="8" fill="#10b981"/>
      </svg>`
  },
  "sky-rally": {
    bg: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)",
    svg: `
      <svg viewBox="0 0 180 140" aria-hidden="true">
        <ellipse cx="90" cy="108" rx="64" ry="14" fill="#ffffff" opacity="0.8"/>
        <path d="M40 82 L90 48 L145 78 L90 92 Z" fill="#0ea5e9"/>
        <path d="M62 74 L92 52 L114 70 Z" fill="#38bdf8"/>
        <polygon points="88,48 94,30 112,48" fill="#f43f5e"/>
        <circle cx="48" cy="40" r="14" fill="#fde047"/>
      </svg>`
  },
  "logic-lab": {
    bg: "linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%)",
    svg: `
      <svg viewBox="0 0 180 140" aria-hidden="true">
        <rect x="46" y="34" width="88" height="72" rx="18" fill="#ec4899"/>
        <rect x="58" y="46" width="64" height="32" rx="10" fill="#fdf2f8"/>
        <circle cx="76" cy="62" r="6" fill="#0ea5e9"/>
        <circle cx="104" cy="62" r="6" fill="#0ea5e9"/>
        <rect x="74" y="88" width="32" height="8" rx="4" fill="#fbcfe8"/>
        <line x1="90" y1="20" x2="90" y2="34" stroke="#db2777" stroke-width="6"/>
        <circle cx="90" cy="18" r="7" fill="#fbbf24"/>
      </svg>`
  },
  "island-adventure": {
    bg: "linear-gradient(135deg, #ccfbf1 0%, #99f6e4 100%)",
    svg: `
      <svg viewBox="0 0 180 140" aria-hidden="true">
        <rect x="20" y="92" width="140" height="28" rx="12" fill="#06b6d4"/>
        <ellipse cx="90" cy="94" rx="48" ry="16" fill="#fde68a"/>
        <path d="M88 86 Q86 52 102 42" stroke="#92400e" stroke-width="8" fill="none" stroke-linecap="round"/>
        <ellipse cx="114" cy="44" rx="18" ry="7" fill="#10b981"/>
        <ellipse cx="90" cy="40" rx="18" ry="7" fill="#059669"/>
        <circle cx="46" cy="44" r="14" fill="#fbbf24"/>
      </svg>`
  },
  "mini-sports-arena": {
    bg: "linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)",
    svg: `
      <svg viewBox="0 0 180 140" aria-hidden="true">
        <ellipse cx="90" cy="96" rx="58" ry="22" fill="#22c55e"/>
        <circle cx="72" cy="70" r="22" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
        <polygon points="72,58 80,65 77,75 67,75 64,65" fill="#1e293b"/>
        <circle cx="122" cy="60" r="18" fill="#ef4444"/>
        <circle cx="122" cy="60" r="10" fill="#ffffff"/>
        <circle cx="122" cy="60" r="4" fill="#ef4444"/>
      </svg>`
  },
  "palace-runner": {
    bg: "linear-gradient(135deg, #431407 0%, #9a3412 45%, #1e3a5f 100%)",
    svg: `
      <svg viewBox="0 0 180 140" aria-hidden="true">
        <rect x="20" y="28" width="140" height="92" rx="8" fill="#78350f"/>
        <rect x="32" y="40" width="28" height="40" rx="4" fill="#0c4a6e"/>
        <rect x="76" y="40" width="28" height="40" rx="4" fill="#0c4a6e"/>
        <rect x="120" y="40" width="28" height="40" rx="4" fill="#0c4a6e"/>
        <rect x="58" y="78" width="64" height="42" fill="#92400e"/>
        <path d="M78 118 L78 88 L102 88 L102 118" fill="#1c1917"/>
        <circle cx="48" cy="24" r="8" fill="#fde68a" opacity="0.85"/>
        <path d="M118 100 L124 78 L130 100 L138 92 L132 110 L124 104 L116 110 L110 92 Z" fill="#f8fafc"/>
        <rect x="126" y="86" width="3" height="22" fill="#94a3b8"/>
      </svg>`
  },
  "neon-bay": {
    bg: "linear-gradient(145deg, #0b1026 0%, #4c1d95 48%, #9a3412 100%)",
    svg: `
      <svg viewBox="0 0 180 140" aria-hidden="true">
        <rect x="0" y="0" width="180" height="140" fill="#0b1026"/>
        <rect x="18" y="48" width="22" height="70" fill="#312e81"/>
        <rect x="48" y="28" width="28" height="90" fill="#1e3a5f"/>
        <rect x="84" y="40" width="24" height="78" fill="#4c1d95"/>
        <rect x="116" y="22" width="32" height="96" fill="#0e7490"/>
        <rect x="22" y="58" width="6" height="6" fill="#fde68a"/>
        <rect x="54" y="44" width="6" height="6" fill="#67e8f9"/>
        <rect x="90" y="56" width="6" height="6" fill="#f472b6"/>
        <rect x="124" y="36" width="6" height="6" fill="#fbbf24"/>
        <rect x="0" y="112" width="180" height="28" fill="#1e293b"/>
        <rect x="0" y="124" width="180" height="4" fill="#f8fafc" opacity="0.35"/>
        <rect x="70" y="100" width="40" height="16" rx="4" fill="#ef4444"/>
        <circle cx="78" cy="118" r="5" fill="#0f172a"/>
        <circle cx="102" cy="118" r="5" fill="#0f172a"/>
        <rect x="72" y="104" width="10" height="4" fill="#22d3ee"/>
        <circle cx="150" cy="24" r="10" fill="#fbbf24" opacity="0.85"/>
      </svg>`
  }
};

export function getGameIllustration(key) {
  return ART_MAP[key] || ART_MAP.blockwood;
}
