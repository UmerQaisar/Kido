// Masjid Nabawi Puzzle Pieces
// Each piece references an SVG file from the Masjid Nabwi Pieces SVGs folder

// Import SVGs as React components
import { ReactComponent as DomeFinialSVG } from '../../assets/masjid-nabawi-pieces/1.svg';
import { ReactComponent as MainDomeSVG } from '../../assets/masjid-nabawi-pieces/2.svg';
import { ReactComponent as BuildingArchesSVG } from '../../assets/masjid-nabawi-pieces/3.svg';
import { ReactComponent as BuildingMidSVG } from '../../assets/masjid-nabawi-pieces/4.svg';
import { ReactComponent as BuildingBaseSVG } from '../../assets/masjid-nabawi-pieces/5.svg';
import { ReactComponent as MinaretCapSVG } from '../../assets/masjid-nabawi-pieces/6.svg';
import { ReactComponent as MinaretBodySVG } from '../../assets/masjid-nabawi-pieces/7.svg';
import { ReactComponent as MinaretUpperSVG } from '../../assets/masjid-nabawi-pieces/8.svg';
import { ReactComponent as MinaretBaseSVG } from '../../assets/masjid-nabawi-pieces/9.svg';
import { ReactComponent as MinaretZigzagSVG } from '../../assets/masjid-nabawi-pieces/10.svg';

// ============================================
// PIECE DATA
// Each piece has: id, name, viewBox, fill, position (transform), SVG component,
// educational message, and drop zone info
// ============================================
export const PIECE_DATA = [
  {
    id: 1,
    name: 'Dome Finial',
    viewBox: { x: 980, y: 700, width: 150, height: 300 },
    fill: '#0B5E32',
    position: { x: 1046, y: 717 },
    SVGComponent: DomeFinialSVG,
    education: {
      title: 'The Dome Finial',
      message: 'The finial (crescent) sits atop the Green Dome, pointing toward the sky. It symbolizes the light of Islam reaching upward.',
      fact: 'The crescent moon became associated with Islam during the Ottoman Empire.',
    },
  },
  {
    id: 2,
    name: 'Main Dome',
    viewBox: { x: 500, y: 1000, width: 1100, height: 750 },
    fill: '#086034',
    position: { x: 1007.65, y: 1005.95 },
    SVGComponent: MainDomeSVG,
    education: {
      title: 'The Green Dome',
      message: 'The famous Green Dome (Al-Qubbah Al-Khadra) marks the tomb of Prophet Muhammad (PBUH). It was originally unpainted wood.',
      fact: 'The dome was painted green in 1837 CE during the Ottoman period. Before that, it was white!',
    },
  },
  {
    id: 3,
    name: 'Building Arches',
    viewBox: { x: 490, y: 1730, width: 1100, height: 135 },
    fill: '#096034',
    position: { x: 513.29, y: 1730.34 },
    SVGComponent: BuildingArchesSVG,
    education: {
      title: 'The Sacred Arches',
      message: 'The beautiful arches welcome millions of visitors each year. Islamic architecture uses arches to create spacious prayer halls.',
      fact: 'The mosque can accommodate over 1 million worshippers during Hajj season!',
    },
  },
  {
    id: 4,
    name: 'Building Mid',
    viewBox: { x: 440, y: 1880, width: 1200, height: 150 },
    fill: '#0A5F34',
    position: { x: 474, y: 1886 },
    SVGComponent: BuildingMidSVG,
    education: {
      title: 'The Prayer Halls',
      message: 'The main building houses the prayer halls where Muslims gather to pray. The original mosque was much smaller.',
      fact: 'Prophet Muhammad (PBUH) helped build the original mosque with his own hands in 622 CE.',
    },
  },
  {
    id: 5,
    name: 'Building Base',
    viewBox: { x: 20, y: 2030, width: 1700, height: 170 },
    fill: '#096035',
    position: { x: 32.44, y: 2035.87 },
    SVGComponent: BuildingBaseSVG,
    education: {
      title: 'The Foundation',
      message: 'The strong foundation supports the entire mosque. It has been expanded many times throughout history.',
      fact: 'The mosque has been expanded and rebuilt many times, growing from a small mud-brick structure to a magnificent building.',
    },
  },
  {
    id: 6,
    name: 'Minaret Cap',
    viewBox: { x: 220, y: 40, width: 100, height: 200 },
    fill: '#788279',
    position: { x: 255.84, y: 44.63 },
    SVGComponent: MinaretCapSVG,
    education: {
      title: 'Minaret Cap',
      message: 'The cap crowns the minaret with an elegant design. Minarets are tall towers used to call Muslims to prayer.',
      fact: 'The call to prayer (Adhan) is recited five times daily from the minarets.',
    },
  },
  {
    id: 7,
    name: 'Minaret Body',
    viewBox: { x: 50, y: 540, width: 450, height: 400 },
    fill: '#77837A',
    position: { x: 346, y: 546 },
    SVGComponent: MinaretBodySVG,
    education: {
      title: 'Minaret Body',
      message: 'The main body of the minaret rises high above the mosque. The grey stone contrasts beautifully with the green dome.',
      fact: 'Masjid al-Nabawi now has 10 minarets, each standing about 105 meters tall!',
    },
  },
  {
    id: 8,
    name: 'Minaret Upper',
    viewBox: { x: 100, y: 230, width: 300, height: 300 },
    fill: '#78847A',
    position: { x: 231.59, y: 233.85 },
    SVGComponent: MinaretUpperSVG,
    education: {
      title: 'Minaret Upper Section',
      message: 'The upper section features a balcony where the muezzin traditionally stood to call the adhan.',
      fact: 'Today, speakers broadcast the adhan, but the balconies remain as a beautiful architectural feature.',
    },
  },
  {
    id: 9,
    name: 'Minaret Base',
    viewBox: { x: 40, y: 920, width: 450, height: 420 },
    fill: '#78837A',
    position: { x: 256.12, y: 925.68 },
    SVGComponent: MinaretBaseSVG,
    education: {
      title: 'Minaret Base',
      message: 'The sturdy base anchors the tall minaret to the ground. It must be strong to support the tower above.',
      fact: 'The first minaret was added to the mosque during the time of Caliph Umar ibn al-Khattab.',
    },
  },
  {
    id: 10,
    name: 'Minaret Zigzag',
    viewBox: { x: 40, y: 1340, width: 420, height: 700 },
    fill: '#78837A',
    position: { x: 260, y: 600 },
    SVGComponent: MinaretZigzagSVG,
    education: {
      title: 'Decorative Pattern',
      message: 'The zigzag pattern adds beauty to the minaret. Islamic art often uses geometric patterns instead of images.',
      fact: 'Geometric patterns in Islamic art represent the infinite nature of Allah.',
    },
  },
];

// ============================================
// DROP ZONES
// Define where each piece should be placed on the board
// Includes acceptance tolerance for easier gameplay
// ============================================
export const DROP_ZONES = PIECE_DATA.filter(p => !p.isDecorative).map(piece => ({
  id: `drop-${piece.id}`,
  pieceId: piece.id,
  pieceName: piece.name,
  x: piece.viewBox.x,
  y: piece.viewBox.y,
  width: piece.viewBox.width,
  height: piece.viewBox.height,
  // Acceptance area (slightly larger than piece for easier placement)
  tolerance: 50,
  accepts: piece.id,
}));

// Helper to get drop zone by piece ID
export const getDropZoneForPiece = (pieceId) => DROP_ZONES.find(dz => dz.pieceId === pieceId);

// ============================================
// DROP ZONES AS OBJECT (for backward compatibility)
// ============================================
export const MasjidNabawiPieceDropZones = DROP_ZONES.reduce((acc, zone) => {
  acc[zone.id] = zone;
  return acc;
}, {});

// ============================================
// BOARD DIMENSIONS
// Based on the original reference image viewBox
// ============================================
export const BOARD_DIMENSIONS = {
  width: 1920,
  height: 2228,
  viewBox: '0 0 1920 2228',
};

// ============================================
// DISTRACTOR PIECES
// Wrong pieces to make the puzzle more challenging
// ============================================
const DistractorDomeSilver = ({ className = '', style = {} }) => (
  <svg viewBox="0 0 200 150" className={className} style={style}>
    <defs>
      <linearGradient id="silverDomeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E8E8E8" />
        <stop offset="50%" stopColor="#C0C0C0" />
        <stop offset="100%" stopColor="#A8A8A8" />
      </linearGradient>
    </defs>
    <ellipse cx="100" cy="150" rx="95" ry="80" fill="url(#silverDomeGrad)" />
    <ellipse cx="100" cy="150" rx="95" ry="80" fill="none" stroke="#909090" strokeWidth="2" />
  </svg>
);

const DistractorDomeBlue = ({ className = '', style = {} }) => (
  <svg viewBox="0 0 200 150" className={className} style={style}>
    <defs>
      <linearGradient id="blueDomeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4A90D9" />
        <stop offset="50%" stopColor="#2E6BB5" />
        <stop offset="100%" stopColor="#1E4A7D" />
      </linearGradient>
    </defs>
    <ellipse cx="100" cy="150" rx="95" ry="80" fill="url(#blueDomeGrad)" />
    <ellipse cx="100" cy="150" rx="95" ry="80" fill="none" stroke="#1E4A7D" strokeWidth="2" />
  </svg>
);

const DistractorMinaretShort = ({ className = '', style = {} }) => (
  <svg viewBox="0 0 80 150" className={className} style={style}>
    <rect x="15" y="30" width="50" height="120" fill="#78837A" rx="3" />
    <polygon points="40,0 70,30 10,30" fill="#788279" />
    <rect x="10" y="100" width="60" height="20" fill="#77837A" />
  </svg>
);

const DistractorMinaretGold = ({ className = '', style = {} }) => (
  <svg viewBox="0 0 60 200" className={className} style={style}>
    <defs>
      <linearGradient id="goldMinaretGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#D4A843" />
        <stop offset="50%" stopColor="#F4D03F" />
        <stop offset="100%" stopColor="#D4A843" />
      </linearGradient>
    </defs>
    <rect x="10" y="40" width="40" height="160" fill="url(#goldMinaretGrad)" rx="3" />
    <polygon points="30,0 55,40 5,40" fill="#D4A843" />
  </svg>
);

const DistractorArchRound = ({ className = '', style = {} }) => (
  <svg viewBox="0 0 150 100" className={className} style={style}>
    <path d="M10,100 L10,40 A65,65 0 0 1 140,40 L140,100 Z" fill="#096034" />
    <path d="M30,100 L30,50 A45,45 0 0 1 120,50 L120,100 Z" fill="#0A5F34" />
  </svg>
);

const DistractorArchPointed = ({ className = '', style = {} }) => (
  <svg viewBox="0 0 150 120" className={className} style={style}>
    <path d="M10,120 L10,60 Q75,0 140,60 L140,120 Z" fill="#B5651D" />
    <path d="M30,120 L30,65 Q75,15 120,65 L120,120 Z" fill="#8B4513" />
  </svg>
);

export const DISTRACTOR_DATA = [
  {
    id: 'distractor-silver-dome',
    name: 'Silver Dome',
    description: 'A silver dome - but the Prophet\'s Mosque has a green dome!',
    SVGComponent: DistractorDomeSilver,
    viewBox: { width: 200, height: 150 },
    feedback: 'Not quite! The dome of Masjid al-Nabawi is famous for its green color, not silver.',
  },
  {
    id: 'distractor-blue-dome',
    name: 'Blue Dome',
    description: 'A blue dome - this belongs to a different mosque!',
    SVGComponent: DistractorDomeBlue,
    viewBox: { width: 200, height: 150 },
    feedback: 'This blue dome looks like it belongs to the Dome of the Rock in Jerusalem, not Masjid al-Nabawi!',
  },
  {
    id: 'distractor-short-minaret',
    name: 'Short Minaret',
    description: 'A short, stubby minaret - the real ones are much taller!',
    SVGComponent: DistractorMinaretShort,
    viewBox: { width: 80, height: 150 },
    feedback: 'The minarets of Masjid al-Nabawi are tall and elegant, about 105 meters high!',
  },
  {
    id: 'distractor-gold-minaret',
    name: 'Golden Minaret',
    description: 'A golden minaret - the real ones are grey stone!',
    SVGComponent: DistractorMinaretGold,
    viewBox: { width: 60, height: 200 },
    feedback: 'The minarets are made of grey stone, not gold. The color scheme keeps the focus on the green dome.',
  },
  {
    id: 'distractor-round-arch',
    name: 'Round Arch',
    description: 'A simple round arch - Islamic arches are more decorative!',
    SVGComponent: DistractorArchRound,
    viewBox: { width: 150, height: 100 },
    feedback: 'Islamic architecture often features pointed or horseshoe arches with beautiful decorations!',
  },
  {
    id: 'distractor-pointed-arch',
    name: 'Brown Pointed Arch',
    description: 'A brown pointed arch - wrong color for this mosque!',
    SVGComponent: DistractorArchPointed,
    viewBox: { width: 150, height: 120 },
    feedback: 'The arches of Masjid al-Nabawi are green to match the overall color scheme of the mosque.',
  },
];

// Distractor pieces as object (for backward compatibility)
export const MasjidNabawiDistractors = DISTRACTOR_DATA.reduce((acc, d) => {
  acc[d.id] = d.SVGComponent;
  return acc;
}, {});

// ============================================
// PUZZLE PIECE COMPONENT
// Renders an individual piece at its correct position
// ============================================
export const PuzzlePiece = ({
  piece,
  className = '',
  style = {},
  onClick,
  isDraggable = false,
}) => {
  const { SVGComponent, name, viewBox } = piece;

  return (
    <div
      className={`puzzle-piece ${className}`}
      style={{
        width: viewBox.width,
        height: viewBox.height,
        cursor: isDraggable ? 'grab' : 'default',
        ...style,
      }}
      onClick={onClick}
      data-piece-id={piece.id}
      data-piece-name={name}
    >
      <SVGComponent
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

// ============================================
// DISTRACTOR PIECE COMPONENT
// Renders a distractor piece
// ============================================
export const DistractorPiece = ({
  distractor,
  className = '',
  style = {},
  onClick,
  isDraggable = false,
}) => {
  const { SVGComponent, name, viewBox } = distractor;

  return (
    <div
      className={`distractor-piece ${className}`}
      style={{
        width: viewBox.width,
        height: viewBox.height,
        cursor: isDraggable ? 'grab' : 'default',
        ...style,
      }}
      onClick={onClick}
      data-distractor-id={distractor.id}
      data-distractor-name={name}
    >
      <SVGComponent
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

// ============================================
// DROP ZONE COMPONENT
// Visual representation of where pieces can be dropped
// ============================================
export const DropZone = ({
  zone,
  isActive = false,
  isCorrect = null,
  className = '',
  style = {},
}) => {
  const getStateStyle = () => {
    if (isCorrect === true) return { stroke: '#22C55E', fill: 'rgba(34, 197, 94, 0.1)' };
    if (isCorrect === false) return { stroke: '#EF4444', fill: 'rgba(239, 68, 68, 0.1)' };
    if (isActive) return { stroke: '#3B82F6', fill: 'rgba(59, 130, 246, 0.1)' };
    return { stroke: '#9CA3AF', fill: 'rgba(156, 163, 175, 0.05)' };
  };

  const stateStyle = getStateStyle();

  return (
    <rect
      className={`drop-zone ${className}`}
      x={zone.x}
      y={zone.y}
      width={zone.width}
      height={zone.height}
      fill={stateStyle.fill}
      stroke={stateStyle.stroke}
      strokeWidth="3"
      strokeDasharray={isActive ? "none" : "10,5"}
      style={style}
      data-zone-id={zone.id}
    />
  );
};

// ============================================
// MASJID NABAWI BOARD
// Renders all pieces in their correct positions
// ============================================
export const MasjidNabawiBoard = ({
  className = '',
  scale = 1,
  showPieces = PIECE_DATA.map(p => p.id), // Array of piece IDs to show
  showDropZones = false,
  activeDropZone = null,
  dropZoneStates = {}, // { zoneId: true/false/null }
}) => {
  const visiblePieces = PIECE_DATA.filter(p => showPieces.includes(p.id));

  return (
    <svg
      className={`masjid-nabawi-board ${className}`}
      viewBox={BOARD_DIMENSIONS.viewBox}
      style={{
        width: BOARD_DIMENSIONS.width * scale,
        height: BOARD_DIMENSIONS.height * scale,
      }}
    >
      {/* Drop zones (rendered first, behind pieces) */}
      {showDropZones && DROP_ZONES.map(zone => (
        <DropZone
          key={zone.id}
          zone={zone}
          isActive={activeDropZone === zone.id}
          isCorrect={dropZoneStates[zone.id]}
        />
      ))}

      {/* Pieces */}
      {visiblePieces.map(piece => {
        const { SVGComponent, id, position, viewBox } = piece;
        return (
          <g
            key={id}
            transform={`translate(${position.x - viewBox.x}, ${position.y - viewBox.y})`}
          >
            <SVGComponent />
          </g>
        );
      })}
    </svg>
  );
};

// ============================================
// EDUCATIONAL MESSAGE COMPONENT
// Shows educational content when a piece is placed
// ============================================
export const EducationalMessage = ({
  piece,
  className = '',
  onClose,
}) => {
  if (!piece?.education) return null;

  const { title, message, fact } = piece.education;

  return (
    <div className={`educational-message ${className}`}>
      <h3 className="text-lg font-bold text-green-800 mb-2">{title}</h3>
      <p className="text-gray-700 mb-3">{message}</p>
      {fact && (
        <div className="bg-green-50 border-l-4 border-green-500 p-3 mb-3">
          <p className="text-sm text-green-800">
            <span className="font-semibold">Fun Fact:</span> {fact}
          </p>
        </div>
      )}
      {onClose && (
        <button
          onClick={onClose}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Continue
        </button>
      )}
    </div>
  );
};

// ============================================
// HELPER: Get piece by ID
// ============================================
export const getPieceById = (id) => PIECE_DATA.find(p => p.id === id);

// ============================================
// HELPER: Get piece by name
// ============================================
export const getPieceByName = (name) => PIECE_DATA.find(p => p.name === name);

// ============================================
// HELPER: Get distractor by ID
// ============================================
export const getDistractorById = (id) => DISTRACTOR_DATA.find(d => d.id === id);

// ============================================
// HELPER: Check if a piece is a distractor
// ============================================
export const isDistractor = (id) => DISTRACTOR_DATA.some(d => d.id === id);

// ============================================
// HELPER: Get random distractors for gameplay
// ============================================
export const getRandomDistractors = (count = 3) => {
  const shuffled = [...DISTRACTOR_DATA].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, DISTRACTOR_DATA.length));
};

// ============================================
// HELPER: Check if piece placement is correct
// ============================================
export const checkPlacement = (pieceId, dropZoneId) => {
  const zone = DROP_ZONES.find(z => z.id === dropZoneId);
  if (!zone) return false;
  return zone.pieceId === pieceId;
};

export default {
  PIECE_DATA,
  DROP_ZONES,
  DISTRACTOR_DATA,
  BOARD_DIMENSIONS,
  MasjidNabawiPieceDropZones,
  MasjidNabawiDistractors,
  PuzzlePiece,
  DistractorPiece,
  DropZone,
  MasjidNabawiBoard,
  EducationalMessage,
  getPieceById,
  getPieceByName,
  getDistractorById,
  getDropZoneForPiece,
  isDistractor,
  getRandomDistractors,
  checkPlacement,
};
