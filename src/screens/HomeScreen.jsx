import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Sparkles } from 'lucide-react';

// Mosque silhouette skyline SVG component
function MosqueSkyline() {
  return (
    <svg
      className="absolute bottom-0 left-0 w-full"
      style={{ height: 'auto', maxHeight: '25vh' }}
      viewBox="0 0 1200 200"
      preserveAspectRatio="xMidYMax meet"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background layer - lighter silhouettes */}
      <g fill="#D4A843" fillOpacity="0.3">
        {/* Far mosque 1 */}
        <path d="M50,200 L50,140 Q75,100 100,140 L100,200 Z" />
        <rect x="70" y="110" width="10" height="90" />

        {/* Far mosque 2 */}
        <path d="M250,200 L250,150 Q280,110 310,150 L310,200 Z" />
        <rect x="275" y="100" width="8" height="100" />

        {/* Far mosque 3 */}
        <path d="M900,200 L900,145 Q940,100 980,145 L980,200 Z" />
        <rect x="930" y="90" width="10" height="110" />

        {/* Far mosque 4 */}
        <path d="M1100,200 L1100,155 Q1130,120 1160,155 L1160,200 Z" />
        <rect x="1125" y="110" width="8" height="90" />
      </g>

      {/* Foreground layer - darker silhouettes */}
      <g fill="#1B5E32" fillOpacity="0.4">
        {/* Main mosque left */}
        <rect x="120" y="130" width="120" height="70" />
        <path d="M140,130 Q180,70 220,130 Z" />
        <rect x="130" y="60" width="12" height="140" />
        <rect x="218" y="70" width="12" height="130" />
        {/* Dome details */}
        <circle cx="180" cy="95" r="25" />

        {/* Central large mosque */}
        <rect x="480" y="110" width="240" height="90" />
        <path d="M520,110 Q600,30 680,110 Z" />
        {/* Main dome */}
        <ellipse cx="600" cy="70" rx="50" ry="40" />
        {/* Small domes */}
        <path d="M490,110 Q510,85 530,110 Z" />
        <path d="M670,110 Q690,85 710,110 Z" />
        {/* Minarets */}
        <rect x="460" y="40" width="14" height="160" />
        <rect x="726" y="40" width="14" height="160" />
        {/* Minaret tops */}
        <path d="M460,40 L467,20 L474,40 Z" />
        <path d="M726,40 L733,20 L740,40 Z" />

        {/* Mosque right - tent style like Faisal */}
        <path d="M820,200 L820,160 L880,80 L940,160 L940,200 Z" />
        <rect x="800" y="60" width="10" height="140" />
        <rect x="950" y="60" width="10" height="140" />

        {/* Small mosque far right */}
        <rect x="1020" y="150" width="80" height="50" />
        <path d="M1030,150 Q1060,110 1090,150 Z" />
        <rect x="1010" y="100" width="8" height="100" />
      </g>

      {/* Ground line */}
      <rect x="0" y="195" width="1200" height="5" fill="#1B5E32" fillOpacity="0.5" />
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
        <pattern id="islamicPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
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
      <rect width="100" height="20" fill="url(#islamicPattern)" />
    </svg>
  );
}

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

function HomeScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-200 via-sky-100 to-amber-50 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Decorative elements */}
      <CrescentMoon className="absolute top-8 right-8 w-16 h-16 sm:w-20 sm:h-20 opacity-80" />
      <IslamicStar className="absolute top-20 left-10 w-8 h-8 sm:w-10 sm:h-10" />
      <IslamicStar className="absolute top-32 right-24 w-6 h-6" />
      <IslamicStar className="absolute top-16 left-1/4 w-5 h-5" />

      {/* Top decorative border */}
      <GeometricBorder className="absolute top-0 left-0 w-full h-6" />

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-center px-6 pb-32 sm:pb-40 z-10"
      >
        {/* Game Title */}
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-islamic-green mb-2 drop-shadow-lg"
              style={{ fontFamily: "'Fredoka One', 'Nunito', sans-serif" }}>
            Mosque Builder
          </h1>

          {/* Decorative line under title */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-1 w-12 sm:w-16 bg-islamic-gold rounded-full" />
            <div className="w-3 h-3 bg-islamic-gold rotate-45" />
            <div className="h-1 w-12 sm:w-16 bg-islamic-gold rounded-full" />
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-lg sm:text-xl md:text-2xl text-islamic-green-light mb-10 sm:mb-12 font-medium"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          Build beautiful mosques and learn about Islam!
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-col items-center gap-4"
        >
          {/* Start Building Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/levels')}
            className="group relative bg-gradient-to-r from-islamic-green to-islamic-green-light
                       text-white text-xl sm:text-2xl font-bold py-4 px-10 sm:py-5 sm:px-14
                       rounded-full shadow-lg hover:shadow-xl transition-shadow
                       flex items-center gap-3"
            style={{ fontFamily: "'Fredoka One', 'Nunito', sans-serif" }}
          >
            <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 group-hover:animate-pulse" />
            Start Building!
            <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 group-hover:animate-pulse" />

            {/* Button glow effect */}
            <div className="absolute inset-0 rounded-full bg-islamic-gold opacity-0
                          group-hover:opacity-20 transition-opacity" />
          </motion.button>

          {/* Architect's Notebook Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/notebook')}
            className="group flex items-center gap-2 bg-white/80 backdrop-blur-sm
                       text-islamic-green text-base sm:text-lg font-semibold
                       py-3 px-6 sm:py-3 sm:px-8 rounded-full shadow-md
                       hover:shadow-lg hover:bg-white transition-all
                       border-2 border-islamic-gold-light"
            style={{ fontFamily: "'Nunito', sans-serif" }}
          >
            <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-islamic-gold-dark" />
            Architect's Notebook
            <span className="text-xl">📖</span>
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Mosque skyline at bottom */}
      <MosqueSkyline />

      {/* Bottom decorative border */}
      <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-islamic-green via-islamic-gold to-islamic-green" />
    </div>
  );
}

export default HomeScreen;
