import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

// Decorative crescent moon
function CrescentMoon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 50 50"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <mask id="crescentMask">
          <circle cx="25" cy="25" r="20" fill="white" />
          <circle cx="32" cy="22" r="16" fill="black" />
        </mask>
      </defs>
      <circle cx="25" cy="25" r="20" fill="#D4A843" mask="url(#crescentMask)" />
      <circle cx="42" cy="12" r="4" fill="#D4A843" />
    </svg>
  );
}

// Decorative star
function IslamicStar({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
      <polygon
        points="20,2 24,15 38,15 27,24 31,38 20,29 9,38 13,24 2,15 16,15"
        fill="#F5D06C"
        opacity="0.8"
      />
    </svg>
  );
}

// Islamic geometric border pattern
function GeometricBorder({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 20"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="islamicPatternMode" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M10,0 L20,10 L10,20 L0,10 Z"
            fill="none"
            stroke="#D4A843"
            strokeWidth="1"
            opacity="0.6"
          />
          <circle cx="10" cy="10" r="3" fill="#D4A843" opacity="0.4" />
        </pattern>
      </defs>
      <rect width="100" height="20" fill="url(#islamicPatternMode)" />
    </svg>
  );
}

// Mosque illustration for Mosque Builder card
function MosqueIllustration({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
      {/* Main dome */}
      <ellipse cx="60" cy="45" rx="35" ry="25" fill="#1B5E32" />
      {/* Building base */}
      <rect x="25" y="45" width="70" height="40" fill="#1B5E32" />
      {/* Door */}
      <rect x="50" y="60" width="20" height="25" rx="10" fill="#144D26" />
      {/* Left minaret */}
      <rect x="10" y="20" width="12" height="65" fill="#2D8B4E" />
      <polygon points="10,20 16,5 22,20" fill="#2D8B4E" />
      <circle cx="16" cy="8" r="3" fill="#D4A843" />
      {/* Right minaret */}
      <rect x="98" y="20" width="12" height="65" fill="#2D8B4E" />
      <polygon points="98,20 104,5 110,20" fill="#2D8B4E" />
      <circle cx="104" cy="8" r="3" fill="#D4A843" />
      {/* Dome crescent */}
      <circle cx="60" cy="25" r="5" fill="#D4A843" />
      {/* Windows */}
      <rect x="35" y="55" width="8" height="12" rx="4" fill="#144D26" />
      <rect x="77" y="55" width="8" height="12" rx="4" fill="#144D26" />
    </svg>
  );
}

// Book/Scroll illustration for Prophet Stories card
function ProphetBookIllustration({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
      {/* Book base */}
      <rect x="20" y="25" width="80" height="60" rx="3" fill="#8B4513" />
      {/* Book spine */}
      <rect x="20" y="25" width="10" height="60" fill="#654321" />
      {/* Pages */}
      <rect x="32" y="28" width="65" height="54" fill="#FFF8DC" />
      {/* Page lines */}
      <line x1="38" y1="38" x2="90" y2="38" stroke="#DEB887" strokeWidth="2" />
      <line x1="38" y1="48" x2="85" y2="48" stroke="#DEB887" strokeWidth="2" />
      <line x1="38" y1="58" x2="88" y2="58" stroke="#DEB887" strokeWidth="2" />
      <line x1="38" y1="68" x2="75" y2="68" stroke="#DEB887" strokeWidth="2" />
      {/* Decorative star on cover */}
      <polygon
        points="60,10 63,18 72,18 65,23 68,32 60,27 52,32 55,23 48,18 57,18"
        fill="#D4A843"
      />
      {/* Decorative border on book */}
      <rect x="22" y="27" width="6" height="56" fill="none" stroke="#D4A843" strokeWidth="1" />
      {/* Ribbon bookmark */}
      <path d="M85,25 L85,15 L90,20 L95,15 L95,25" fill="#C41E3A" />
    </svg>
  );
}

// Game mode card component
function GameModeCard({ title, subtitle, illustration: Illustration, color, delay, onClick }) {
  const colorClasses = {
    green: {
      bg: 'bg-gradient-to-br from-islamic-green-light to-islamic-green',
      border: 'border-islamic-green-dark',
      shadow: 'shadow-islamic-green/30',
      hover: 'hover:shadow-islamic-green/50',
    },
    gold: {
      bg: 'bg-gradient-to-br from-amber-500 to-amber-700',
      border: 'border-amber-800',
      shadow: 'shadow-amber-500/30',
      hover: 'hover:shadow-amber-500/50',
    },
  };

  const colors = colorClasses[color] || colorClasses.green;

  return (
    <motion.button
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        relative w-full max-w-xs
        ${colors.bg} ${colors.border}
        rounded-3xl border-4 p-6 pb-8
        shadow-xl ${colors.shadow} ${colors.hover}
        transition-shadow duration-300
        flex flex-col items-center gap-4
        cursor-pointer overflow-hidden
      `}
    >
      {/* Background pattern overlay */}
      <div className="absolute inset-0 opacity-10 islamic-pattern-bg" />

      {/* Illustration container */}
      <motion.div
        className="relative z-10 w-32 h-28 flex items-center justify-center bg-white/20 rounded-2xl p-3"
        whileHover={{ rotate: [0, -3, 3, 0] }}
        transition={{ duration: 0.5 }}
      >
        <Illustration className="w-full h-full drop-shadow-lg" />
      </motion.div>

      {/* Text content */}
      <div className="relative z-10 text-center">
        <h2
          className="text-2xl sm:text-3xl font-bold text-white drop-shadow-md mb-1"
          style={{ fontFamily: "'Fredoka One', sans-serif" }}
        >
          {title}
        </h2>
        <p
          className="text-sm sm:text-base text-white/90 font-medium"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          {subtitle}
        </p>
      </div>

      {/* Decorative corner stars */}
      <div className="absolute top-2 right-2 w-6 h-6">
        <IslamicStar className="w-full h-full opacity-60" />
      </div>
      <div className="absolute bottom-3 left-3 w-4 h-4">
        <IslamicStar className="w-full h-full opacity-40" />
      </div>
    </motion.button>
  );
}

function GameModeScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-200 via-sky-100 to-amber-50 flex flex-col items-center justify-center relative overflow-hidden px-4">
      {/* Decorative elements */}
      <CrescentMoon className="absolute top-6 right-6 w-14 h-14 sm:w-18 sm:h-18 opacity-80" />
      <IslamicStar className="absolute top-16 left-8 w-8 h-8 sm:w-10 sm:h-10" />
      <IslamicStar className="absolute top-28 right-20 w-5 h-5" />
      <IslamicStar className="absolute bottom-32 left-12 w-6 h-6" />
      <IslamicStar className="absolute bottom-20 right-16 w-7 h-7" />

      {/* Top decorative border */}
      <GeometricBorder className="absolute top-0 left-0 w-full h-6" />

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-8 sm:mb-12 z-10"
      >
        <h1
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-islamic-green mb-3 drop-shadow-lg"
          style={{ fontFamily: "'Fredoka One', sans-serif" }}
        >
          Islamic Quest
        </h1>

        {/* Decorative line */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="h-1 w-10 sm:w-14 bg-islamic-gold rounded-full" />
          <div className="w-2.5 h-2.5 bg-islamic-gold rotate-45" />
          <div className="h-1 w-10 sm:w-14 bg-islamic-gold rounded-full" />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-lg sm:text-xl text-islamic-green-light font-medium"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          Choose your adventure!
        </motion.p>
      </motion.div>

      {/* Game mode cards */}
      <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 z-10">
        <GameModeCard
          title="Mosque Builder"
          subtitle="Build beautiful mosques"
          illustration={MosqueIllustration}
          color="green"
          delay={0.2}
          onClick={() => navigate('/home')}
        />

        <GameModeCard
          title="Prophet Stories"
          subtitle="Learn through adventures"
          illustration={ProphetBookIllustration}
          color="gold"
          delay={0.4}
          onClick={() => navigate('/prophets')}
        />
      </div>

      {/* Bottom decorative border */}
      <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-islamic-green via-islamic-gold to-islamic-green" />
    </div>
  );
}

export default GameModeScreen;
