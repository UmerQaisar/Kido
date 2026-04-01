// Masjid al-Nabawi SVG Components
// Using the external detailed SVG for display, simplified pieces for gameplay

// Color palette matching the external SVG
const COLORS = {
  // Dome colors (from external SVG)
  domeDark: '#1B6B3A',
  domeLight: '#2D9B4E',
  domeMid: '#238B42',
  domeBase: '#1B5E32',
  domeHighlight: '#DDF1E6',

  // Minaret colors (from external SVG)
  minaretDark: '#727A72',
  minaretMid: '#7A857C',
  minaretLight: '#878C86',

  // Accent colors
  gold: '#D4A843',
  goldDark: '#C8963E',
  cream: '#E8DCC8',
  creamDark: '#D4C8B0',
  creamLight: '#F5EDE0',
  patternLine: '#C4B896',

  // Silhouette
  silhouette: '#D1D5DB',
};

// ============================================
// COMPLETE MOSQUE - Uses external SVG file
// ============================================
export function MasjidNabawiComplete({ className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <img
        src="/assets/masjid-nabawi.svg"
        alt="Masjid al-Nabawi"
        className="w-full h-full object-contain"
      />
    </div>
  );
}

// ============================================
// SILHOUETTE VERSION (for puzzle background)
// Uses CSS filter to create grey version
// ============================================
export function MasjidNabawiSilhouette({ className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <img
        src="/assets/masjid-nabawi.svg"
        alt="Masjid al-Nabawi Silhouette"
        className="w-full h-full object-contain"
        style={{
          filter: 'grayscale(100%) brightness(1.4) contrast(0.5)',
          opacity: 0.4,
        }}
      />
    </div>
  );
}

// ============================================
// INDIVIDUAL PUZZLE PIECES
// Simplified versions for drag-and-drop gameplay
// Styled to match the external SVG color palette
// ============================================
export const MasjidNabawiPieces = {

  // Piece 1: Dome Top Half - large green dome
  domeTop: ({ className = '', style = {} }) => (
    <svg viewBox="0 0 260 150" className={className} style={style}>
      {/* Gradient-like effect with multiple paths */}
      <defs>
        <linearGradient id="domeGradTop" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={COLORS.domeDark} />
          <stop offset="50%" stopColor={COLORS.domeMid} />
          <stop offset="100%" stopColor={COLORS.domeLight} />
        </linearGradient>
      </defs>
      <path d="M5,150 Q5,30 130,5 Q255,30 255,150 L130,150 Z" fill="url(#domeGradTop)" />
      {/* Subtle texture lines */}
      <g stroke={COLORS.domeHighlight} strokeWidth="0.8" opacity="0.3">
        <path d="M60,140 Q60,60 110,30" fill="none" />
        <path d="M130,150 L130,5" fill="none" />
        <path d="M200,140 Q200,60 150,30" fill="none" />
        <path d="M20,120 Q130,90 240,120" fill="none" />
        <path d="M50,80 Q130,50 210,80" fill="none" />
      </g>
      <path d="M5,150 Q5,30 130,5 Q255,30 255,150" fill="none" stroke={COLORS.domeDark} strokeWidth="2" />
    </svg>
  ),

  // Piece 2: Dome Bottom Half
  domeBottom: ({ className = '', style = {} }) => (
    <svg viewBox="0 0 260 110" className={className} style={style}>
      <defs>
        <linearGradient id="domeGradBottom" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={COLORS.domeDark} />
          <stop offset="50%" stopColor={COLORS.domeMid} />
          <stop offset="100%" stopColor={COLORS.domeLight} />
        </linearGradient>
      </defs>
      <rect x="5" y="0" width="250" height="110" fill="url(#domeGradBottom)" />
      <g stroke={COLORS.domeHighlight} strokeWidth="0.8" opacity="0.3">
        <path d="M20,80 Q130,60 240,80" fill="none" />
        <path d="M15,40 Q130,25 245,40" fill="none" />
        <line x1="60" y1="0" x2="60" y2="110" />
        <line x1="130" y1="0" x2="130" y2="110" />
        <line x1="200" y1="0" x2="200" y2="110" />
      </g>
    </svg>
  ),

  // Piece 3: Golden Dome Finial
  domeFinial: ({ className = '', style = {} }) => (
    <svg viewBox="0 0 50 70" className={className} style={style}>
      {/* Base */}
      <rect x="18" y="50" width="14" height="15" fill={COLORS.goldDark} />
      {/* Sphere */}
      <ellipse cx="25" cy="40" rx="12" ry="14" fill={COLORS.gold} />
      <ellipse cx="22" cy="36" rx="5" ry="6" fill={COLORS.goldDark} opacity="0.3" />
      {/* Stem */}
      <rect x="22" y="20" width="6" height="10" fill={COLORS.gold} />
      {/* Crescent */}
      <circle cx="25" cy="12" r="8" fill={COLORS.gold} />
      <circle cx="28" cy="10" r="6" fill="white" />
      {/* Star */}
      <circle cx="35" cy="5" r="2" fill={COLORS.gold} />
    </svg>
  ),

  // Piece 4: Minaret Upper Section (matching external SVG grey tones)
  minaretUpper: ({ className = '', style = {} }) => (
    <svg viewBox="0 0 70 130" className={className} style={style}>
      {/* Top pointed section */}
      <rect x="22" y="45" width="36" height="42" fill={COLORS.minaretLight} />
      <polygon points="40,45 22,30 58,30" fill={COLORS.minaretMid} />
      <polygon points="40,30 32,18 48,18" fill={COLORS.minaretDark} />
      {/* Crescent */}
      <circle cx="40" cy="14" r="5" fill={COLORS.gold} />
      <ellipse cx="42" cy="13" rx="3" ry="4" fill="white" />
      {/* Upper body */}
      <rect x="15" y="90" width="50" height="40" fill={COLORS.minaretLight} />
      {/* Pattern band */}
      <rect x="15" y="100" width="50" height="20" fill={COLORS.minaretMid} />
      <path d="M15,108 L22,100 L29,108 L36,100 L43,108 L50,100 L57,108 L65,100"
            fill="none" stroke={COLORS.minaretDark} strokeWidth="1" />
    </svg>
  ),

  // Piece 5: Minaret Lower Section
  minaretLower: ({ className = '', style = {} }) => (
    <svg viewBox="0 0 80 200" className={className} style={style}>
      <rect x="5" y="0" width="70" height="200" fill={COLORS.minaretLight} />
      {/* Pattern band 1 */}
      <rect x="5" y="30" width="70" height="40" fill={COLORS.minaretMid} />
      <path d="M5,40 L15,30 L25,40 L35,30 L45,40 L55,30 L65,40 L75,30"
            fill="none" stroke={COLORS.minaretDark} strokeWidth="1.5" />
      <path d="M5,50 L15,60 L25,50 L35,60 L45,50 L55,60 L65,50 L75,60"
            fill="none" stroke={COLORS.minaretDark} strokeWidth="1.5" />
      {/* Pattern band 2 */}
      <rect x="5" y="120" width="70" height="35" fill={COLORS.minaretMid} />
      <path d="M5,130 L15,120 L25,130 L35,120 L45,130 L55,120 L65,130 L75,130"
            fill="none" stroke={COLORS.minaretDark} strokeWidth="1.5" />
      {/* Horizontal lines */}
      <line x1="5" y1="80" x2="75" y2="80" stroke={COLORS.minaretDark} strokeWidth="1" />
      <line x1="5" y1="100" x2="75" y2="100" stroke={COLORS.minaretDark} strokeWidth="1" />
      <line x1="5" y1="170" x2="75" y2="170" stroke={COLORS.minaretDark} strokeWidth="1" />
    </svg>
  ),

  // Piece 6: Minaret Balcony Ring
  minaretBalcony: ({ className = '', style = {} }) => (
    <svg viewBox="0 0 100 30" className={className} style={style}>
      <rect x="5" y="15" width="90" height="12" fill={COLORS.minaretDark} />
      <rect x="10" y="8" width="80" height="10" fill={COLORS.minaretMid} />
      <rect x="15" y="3" width="70" height="8" fill={COLORS.minaretLight} />
    </svg>
  ),

  // Piece 7: Dome Base/Drum
  domeBase: ({ className = '', style = {} }) => (
    <svg viewBox="0 0 260 55" className={className} style={style}>
      <rect x="5" y="5" width="250" height="45" fill={COLORS.domeBase} />
      {/* Horizontal lines */}
      <line x1="5" y1="15" x2="255" y2="15" stroke={COLORS.domeDark} strokeWidth="1" opacity="0.5" />
      <line x1="5" y1="25" x2="255" y2="25" stroke={COLORS.domeDark} strokeWidth="1" opacity="0.5" />
      <line x1="5" y1="35" x2="255" y2="35" stroke={COLORS.domeDark} strokeWidth="1" opacity="0.5" />
    </svg>
  ),

  // Piece 8: Building Wall Section
  buildingWall: ({ className = '', style = {} }) => (
    <svg viewBox="0 0 370 90" className={className} style={style}>
      <rect x="5" y="5" width="360" height="80" fill={COLORS.cream} />
      {/* Arched details */}
      <path d="M25,85 L25,35 Q55,15 85,35 L85,85" fill="none" stroke={COLORS.patternLine} strokeWidth="2" />
      <path d="M105,85 L105,35 Q135,15 165,35 L165,85" fill="none" stroke={COLORS.patternLine} strokeWidth="2" />
      <path d="M185,85 L185,35 Q215,15 245,35 L245,85" fill="none" stroke={COLORS.patternLine} strokeWidth="2" />
      <path d="M265,85 L265,35 Q295,15 325,35 L325,85" fill="none" stroke={COLORS.patternLine} strokeWidth="2" />
      {/* Horizontal lines */}
      <line x1="5" y1="20" x2="365" y2="20" stroke={COLORS.patternLine} strokeWidth="1.5" />
      <line x1="5" y1="30" x2="365" y2="30" stroke={COLORS.patternLine} strokeWidth="1.5" />
    </svg>
  ),
};

// ============================================
// DISTRACTOR PIECES
// ============================================
export const MasjidNabawiDistractors = {
  // Silver/grey dome (wrong color)
  silverDome: ({ className = '', style = {} }) => (
    <svg viewBox="0 0 200 120" className={className} style={style}>
      <defs>
        <linearGradient id="silverGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#808080" />
          <stop offset="50%" stopColor="#A0A0A0" />
          <stop offset="100%" stopColor="#C0C0C0" />
        </linearGradient>
      </defs>
      <path d="M5,120 Q5,20 100,5 Q195,20 195,120 Z" fill="url(#silverGrad)" />
      <path d="M5,120 Q5,20 100,5 Q195,20 195,120" fill="none" stroke="#808080" strokeWidth="2" />
    </svg>
  ),

  // Short stubby minaret (wrong proportions)
  stubbyMinaret: ({ className = '', style = {} }) => (
    <svg viewBox="0 0 80 100" className={className} style={style}>
      <rect x="10" y="30" width="60" height="70" fill={COLORS.minaretLight} />
      <polygon points="40,30 10,15 70,15" fill={COLORS.minaretMid} />
      <polygon points="40,15 30,5 50,5" fill={COLORS.minaretDark} />
      <circle cx="40" cy="3" r="4" fill={COLORS.gold} />
    </svg>
  ),

  // Flat rectangular roof (wrong shape)
  flatRoof: ({ className = '', style = {} }) => (
    <svg viewBox="0 0 200 60" className={className} style={style}>
      <rect x="5" y="5" width="190" height="50" fill="#8B7355" />
      <line x1="5" y1="15" x2="195" y2="15" stroke="#6B5344" strokeWidth="2" />
      <line x1="5" y1="30" x2="195" y2="30" stroke="#6B5344" strokeWidth="2" />
      <line x1="5" y1="45" x2="195" y2="45" stroke="#6B5344" strokeWidth="2" />
    </svg>
  ),
};

// ============================================
// DROP ZONE POSITIONS (relative to 400x500 viewBox)
// ============================================
export const MasjidNabawiDropZones = {
  domeTop: { x: 95, y: 130, width: 260, height: 150 },
  domeBottom: { x: 95, y: 270, width: 260, height: 110 },
  domeFinial: { x: 200, y: 70, width: 50, height: 70 },
  minaretUpper: { x: 30, y: 10, width: 70, height: 130 },
  minaretLower: { x: 40, y: 170, width: 80, height: 200 },
  minaretBalcony: { x: 30, y: 155, width: 100, height: 30 },
  domeBase: { x: 95, y: 375, width: 260, height: 55 },
  buildingWall: { x: 15, y: 415, width: 370, height: 90 },
};

export default {
  MasjidNabawiComplete,
  MasjidNabawiSilhouette,
  MasjidNabawiPieces,
  MasjidNabawiDistractors,
  MasjidNabawiDropZones,
};
