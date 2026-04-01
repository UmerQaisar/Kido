import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, HardHat } from 'lucide-react';
import { getLevelById } from '../data/levels';
import { useGameStore } from '../store';
import { MasjidNabawiInlineSVG } from '../components/mosques';

// Full-color mosque illustrations for the intro screen
function MosqueIllustration({ levelId }) {
  const illustrations = {
    // Masjid al-Nabawi - Uses the detailed inline SVG (100% matching the original)
    1: (
      <div className="w-full h-full flex items-center justify-center">
        <MasjidNabawiInlineSVG className="w-full h-auto max-h-80" />
      </div>
    ),

    // Faisal Mosque - Modern tent design
    2: (
      <svg viewBox="0 0 300 200" className="w-full h-full">
        {/* Sky with mountains */}
        <rect width="300" height="200" fill="#E8F4FD" />
        <polygon points="0,180 50,120 100,160 150,100 200,150 250,110 300,180" fill="#8FBC8F" opacity="0.4" />

        {/* Ground */}
        <rect x="0" y="175" width="300" height="25" fill="#C4B896" opacity="0.5" />

        {/* Main tent structure */}
        <polygon points="150,30 70,170 230,170" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="2" />
        <polygon points="150,40 85,165 215,165" fill="#F5F5F5" stroke="#1B5E32" strokeWidth="1" />

        {/* Triangular panels on tent */}
        <line x1="150" y1="40" x2="100" y2="165" stroke="#D4A843" strokeWidth="1" />
        <line x1="150" y1="40" x2="200" y2="165" stroke="#D4A843" strokeWidth="1" />
        <line x1="150" y1="40" x2="150" y2="165" stroke="#D4A843" strokeWidth="1" />

        {/* Entrance */}
        <rect x="130" y="140" width="40" height="30" fill="#2D8B4E" />
        <path d="M130,140 Q150,120 170,140" fill="#2D8B4E" />

        {/* Four tall minarets */}
        <rect x="20" y="25" width="12" height="150" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="2" />
        <polygon points="26,25 18,10 34,10" fill="#D4A843" />

        <rect x="55" y="35" width="10" height="140" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="1.5" />
        <polygon points="60,35 53,22 67,22" fill="#D4A843" />

        <rect x="235" y="35" width="10" height="140" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="1.5" />
        <polygon points="240,35 233,22 247,22" fill="#D4A843" />

        <rect x="268" y="25" width="12" height="150" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="2" />
        <polygon points="274,25 266,10 282,10" fill="#D4A843" />

        {/* Courtyard steps */}
        <rect x="90" y="170" width="120" height="5" fill="#E0E0E0" />
        <rect x="100" y="175" width="100" height="5" fill="#D0D0D0" />
      </svg>
    ),

    // Blue Mosque - Multiple domes, 6 minarets
    3: (
      <svg viewBox="0 0 300 200" className="w-full h-full">
        {/* Sky */}
        <rect width="300" height="200" fill="#E8F4FD" />

        {/* Ground */}
        <rect x="0" y="175" width="300" height="25" fill="#F5D06C" opacity="0.3" />

        {/* Main building */}
        <rect x="50" y="120" width="200" height="60" fill="#FFFFFF" stroke="#5BA3C6" strokeWidth="2" />

        {/* Cascading domes */}
        <ellipse cx="150" cy="100" rx="50" ry="40" fill="#5BA3C6" stroke="#3D8AB0" strokeWidth="2" />
        <ellipse cx="90" cy="115" rx="30" ry="25" fill="#87CEEB" stroke="#5BA3C6" strokeWidth="2" />
        <ellipse cx="210" cy="115" rx="30" ry="25" fill="#87CEEB" stroke="#5BA3C6" strokeWidth="2" />
        <ellipse cx="150" cy="125" rx="25" ry="20" fill="#B0D4E8" stroke="#5BA3C6" strokeWidth="1" />

        {/* Gold finials on domes */}
        <ellipse cx="150" cy="60" rx="4" ry="7" fill="#D4A843" />
        <ellipse cx="90" cy="90" rx="3" ry="5" fill="#D4A843" />
        <ellipse cx="210" cy="90" rx="3" ry="5" fill="#D4A843" />

        {/* Windows with blue tiles pattern */}
        <rect x="70" y="140" width="20" height="30" fill="#5BA3C6" rx="10" />
        <rect x="100" y="140" width="20" height="30" fill="#5BA3C6" rx="10" />
        <rect x="140" y="140" width="20" height="30" fill="#5BA3C6" rx="10" />
        <rect x="180" y="140" width="20" height="30" fill="#5BA3C6" rx="10" />
        <rect x="210" y="140" width="20" height="30" fill="#5BA3C6" rx="10" />

        {/* 6 Minarets */}
        <rect x="15" y="40" width="12" height="135" fill="#FFFFFF" stroke="#5BA3C6" strokeWidth="2" />
        <polygon points="21,40 12,25 30,25" fill="#5BA3C6" />
        <ellipse cx="21" cy="25" rx="2" ry="4" fill="#D4A843" />

        <rect x="40" y="60" width="10" height="115" fill="#FFFFFF" stroke="#5BA3C6" strokeWidth="1.5" />
        <polygon points="45,60 38,48 52,48" fill="#87CEEB" />

        <rect x="250" y="60" width="10" height="115" fill="#FFFFFF" stroke="#5BA3C6" strokeWidth="1.5" />
        <polygon points="255,60 248,48 262,48" fill="#87CEEB" />

        <rect x="273" y="40" width="12" height="135" fill="#FFFFFF" stroke="#5BA3C6" strokeWidth="2" />
        <polygon points="279,40 270,25 288,25" fill="#5BA3C6" />
        <ellipse cx="279" cy="25" rx="2" ry="4" fill="#D4A843" />

        {/* Additional smaller minarets */}
        <rect x="60" y="80" width="8" height="95" fill="#FFFFFF" stroke="#5BA3C6" strokeWidth="1" />
        <rect x="232" y="80" width="8" height="95" fill="#FFFFFF" stroke="#5BA3C6" strokeWidth="1" />

        {/* Courtyard */}
        <rect x="80" y="175" width="140" height="10" fill="#E8E8E8" stroke="#CCCCCC" strokeWidth="1" />
      </svg>
    ),

    // Masjid al-Haram - Kaaba in center
    4: (
      <svg viewBox="0 0 300 200" className="w-full h-full">
        {/* Sky */}
        <rect width="300" height="200" fill="#E8F4FD" />

        {/* Surrounding building structure */}
        <rect x="20" y="80" width="260" height="100" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="2" />

        {/* Arched colonnade */}
        {[40, 70, 100, 130, 160, 190, 220, 250].map((x, i) => (
          <path key={i} d={`M${x-10},180 Q${x-10},150 ${x},150 Q${x+10},150 ${x+10},180`}
                fill="none" stroke="#D4A843" strokeWidth="2" />
        ))}

        {/* Mataaf (circumambulation area) */}
        <ellipse cx="150" cy="140" rx="60" ry="35" fill="#F5F5F5" stroke="#D4A843" strokeWidth="2" />

        {/* The Kaaba */}
        <rect x="125" y="115" width="50" height="50" fill="#1a1a1a" stroke="#D4A843" strokeWidth="2" />
        <rect x="125" y="125" width="50" height="15" fill="#D4A843" />
        <rect x="145" y="140" width="10" height="25" fill="#2D2D2D" />

        {/* Minarets */}
        <rect x="5" y="30" width="14" height="150" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="2" />
        <polygon points="12,30 2,15 22,15" fill="#2D8B4E" />
        <ellipse cx="12" cy="15" rx="2" ry="4" fill="#D4A843" />

        <rect x="35" y="50" width="10" height="130" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="1.5" />
        <polygon points="40,50 33,38 47,38" fill="#2D8B4E" />

        <rect x="255" y="50" width="10" height="130" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="1.5" />
        <polygon points="260,50 253,38 267,38" fill="#2D8B4E" />

        <rect x="281" y="30" width="14" height="150" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="2" />
        <polygon points="288,30 278,15 298,15" fill="#2D8B4E" />
        <ellipse cx="288" cy="15" rx="2" ry="4" fill="#D4A843" />

        {/* Upper gallery arches */}
        <rect x="20" y="80" width="260" height="25" fill="#F8F8F8" stroke="#1B5E32" strokeWidth="1" />
      </svg>
    ),

    // Al-Aqsa Compound - Golden dome + Silver dome
    5: (
      <svg viewBox="0 0 300 200" className="w-full h-full">
        {/* Sky */}
        <rect width="300" height="200" fill="#E8F4FD" />

        {/* Ground/Platform */}
        <rect x="0" y="165" width="300" height="35" fill="#E8DCC8" />
        <rect x="30" y="155" width="240" height="15" fill="#D4C4A8" />

        {/* Dome of the Rock - Octagonal base with golden dome */}
        <polygon points="80,155 60,130 60,100 80,75 120,75 140,100 140,130 120,155"
                 fill="#FFFFFF" stroke="#D4A843" strokeWidth="2" />
        <ellipse cx="100" cy="75" rx="35" ry="30" fill="#D4A843" stroke="#B8922E" strokeWidth="2" />
        <ellipse cx="100" cy="45" rx="4" ry="7" fill="#D4A843" stroke="#B8922E" strokeWidth="1" />

        {/* Blue tile pattern on Dome of the Rock */}
        <rect x="70" y="110" width="60" height="20" fill="#5BA3C6" opacity="0.6" />
        {[70, 85, 100, 115].map((x, i) => (
          <rect key={i} x={x} y="130" width="12" height="20" fill="#5BA3C6" rx="6" opacity="0.8" />
        ))}

        {/* Al-Aqsa Mosque - Silver dome */}
        <rect x="170" y="110" width="100" height="55" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="2" />
        <ellipse cx="220" cy="105" rx="35" ry="28" fill="#A8A8A8" stroke="#808080" strokeWidth="2" />
        <ellipse cx="220" cy="77" rx="3" ry="5" fill="#808080" />

        {/* Al-Aqsa arched entrance */}
        <path d="M200,165 Q200,140 220,140 Q240,140 240,165" fill="#2D8B4E" stroke="#1B5E32" strokeWidth="1" />
        <rect x="185" y="130" width="15" height="35" fill="#87CEEB" />
        <rect x="250" y="130" width="15" height="35" fill="#87CEEB" />

        {/* Minarets */}
        <rect x="25" y="60" width="12" height="105" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="2" />
        <polygon points="31,60 22,45 40,45" fill="#2D8B4E" />
        <ellipse cx="31" cy="45" rx="2" ry="4" fill="#D4A843" />

        <rect x="150" y="70" width="10" height="95" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="1.5" />
        <polygon points="155,70 148,58 162,58" fill="#2D8B4E" />

        <rect x="275" y="60" width="12" height="105" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="2" />
        <polygon points="281,60 272,45 290,45" fill="#2D8B4E" />
        <ellipse cx="281" cy="45" rx="2" ry="4" fill="#D4A843" />

        {/* Qanatir (arched gates to platform) */}
        <path d="M45,165 Q55,150 65,165" fill="none" stroke="#D4A843" strokeWidth="3" />
        <path d="M235,165 Q245,150 255,165" fill="none" stroke="#D4A843" strokeWidth="3" />

        {/* Olive trees */}
        <ellipse cx="165" cy="150" rx="8" ry="10" fill="#2D8B4E" opacity="0.7" />
        <rect x="163" y="155" width="4" height="10" fill="#8B4513" />
      </svg>
    ),
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {illustrations[levelId] || <div className="h-48 bg-gray-200 rounded-lg" />}
    </div>
  );
}

function IntroScreen() {
  const { levelId } = useParams();
  const navigate = useNavigate();
  const startPuzzle = useGameStore((state) => state.startPuzzle);

  const level = getLevelById(parseInt(levelId));

  // Reset puzzle state when entering this screen
  useEffect(() => {
    if (level) {
      startPuzzle(level.id);
    }
  }, [level, startPuzzle]);

  // Handle invalid level
  if (!level) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white flex items-center justify-center">
        <div className="text-center p-8">
          <h1 className="text-2xl font-bold text-islamic-green mb-4">Level not found</h1>
          <button
            onClick={() => navigate('/levels')}
            className="text-islamic-green underline"
          >
            Back to Level Select
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-sky-50 flex flex-col">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-30 bg-white/80 backdrop-blur-md shadow-sm"
      >
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate('/levels')}
            className="p-2 rounded-full bg-islamic-green/10 hover:bg-islamic-green/20 transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-islamic-green" />
          </motion.button>
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-islamic-green">
              Level {level.id}
            </h1>
            <p className="text-sm text-gray-500">{level.name}</p>
          </div>
        </div>
      </motion.header>

      {/* Main content - Storybook style */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-6 sm:py-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-lg"
        >
          {/* Storybook page frame */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-islamic-gold-light">
            {/* Mosque illustration */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-gradient-to-b from-sky-100 to-white p-4 sm:p-6"
            >
              <MosqueIllustration levelId={level.id} />
            </motion.div>

            {/* Mosque name banner */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="bg-islamic-green text-white px-6 py-3 flex items-center justify-between"
            >
              <div>
                <h2 className="text-xl sm:text-2xl font-bold" style={{ fontFamily: "'Fredoka One', sans-serif" }}>
                  {level.subtitle || level.name}
                </h2>
                <p className="text-green-100 text-sm">
                  {level.city}, {level.country} {level.flag}
                </p>
              </div>
              <span className="text-3xl">{level.flag}</span>
            </motion.div>

            {/* Intro text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="p-6 sm:p-8"
            >
              <p className="text-lg sm:text-xl text-gray-700 leading-relaxed"
                 style={{ fontFamily: "'Nunito', sans-serif" }}>
                {level.introText}
              </p>
            </motion.div>

            {/* Decorative divider */}
            <div className="flex items-center justify-center gap-2 px-6 pb-4">
              <div className="h-0.5 w-16 bg-islamic-gold rounded-full" />
              <div className="w-2 h-2 bg-islamic-gold rotate-45" />
              <div className="h-0.5 w-16 bg-islamic-gold rounded-full" />
            </div>

            {/* Let's Build button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="p-6 pt-2"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate(`/play/${level.id}`)}
                className="w-full bg-gradient-to-r from-islamic-green to-islamic-green-light
                         text-white text-xl sm:text-2xl font-bold py-4 sm:py-5 px-8
                         rounded-2xl shadow-lg hover:shadow-xl transition-shadow
                         flex items-center justify-center gap-3"
                style={{ fontFamily: "'Fredoka One', sans-serif" }}
              >
                <HardHat className="w-7 h-7 sm:w-8 sm:h-8" />
                Let's Build!
                <span className="text-2xl">🏗️</span>
              </motion.button>
            </motion.div>
          </div>

          {/* Page number decoration */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center mt-4"
          >
            <span className="inline-block bg-islamic-gold-light text-islamic-green-dark
                           text-sm font-semibold px-4 py-1 rounded-full">
              Level {level.id} of 5
            </span>
          </motion.div>
        </motion.div>
      </main>

      {/* Decorative bottom */}
      <div className="h-2 bg-gradient-to-r from-islamic-green via-islamic-gold to-islamic-green" />
    </div>
  );
}

export default IntroScreen;
