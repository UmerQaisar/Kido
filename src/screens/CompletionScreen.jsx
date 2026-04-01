import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';
import { Star, ArrowRight, RotateCcw, Home } from 'lucide-react';
import { getLevelById, levels } from '../data/levels';
import { useGameStore } from '../store';
import { MasjidNabawiInlineSVG } from '../components/mosques';

// Completed mosque illustrations
function CompletedMosqueIllustration({ levelId }) {
  const illustrations = {
    // Level 1: Masjid al-Nabawi - Use the detailed inline SVG (100% matching)
    1: (
      <div className="w-full h-full flex items-center justify-center">
        <MasjidNabawiInlineSVG className="w-full h-auto max-h-72 sm:max-h-80" />
      </div>
    ),

    // Level 2: Faisal Mosque
    2: (
      <svg viewBox="0 0 300 200" className="w-full h-full">
        <rect width="300" height="200" fill="#E8F4FD" />
        <polygon points="0,180 50,120 100,160 150,100 200,150 250,110 300,180" fill="#8FBC8F" opacity="0.4" />
        <rect x="0" y="175" width="300" height="25" fill="#C4B896" opacity="0.5" />
        <polygon points="150,30 70,170 230,170" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="2" />
        <polygon points="150,40 85,165 215,165" fill="#F5F5F5" stroke="#1B5E32" strokeWidth="1" />
        <line x1="150" y1="40" x2="100" y2="165" stroke="#D4A843" strokeWidth="1" />
        <line x1="150" y1="40" x2="200" y2="165" stroke="#D4A843" strokeWidth="1" />
        <line x1="150" y1="40" x2="150" y2="165" stroke="#D4A843" strokeWidth="1" />
        <rect x="130" y="140" width="40" height="30" fill="#2D8B4E" />
        <path d="M130,140 Q150,120 170,140" fill="#2D8B4E" />
        <rect x="20" y="25" width="12" height="150" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="2" />
        <polygon points="26,25 18,10 34,10" fill="#D4A843" />
        <rect x="268" y="25" width="12" height="150" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="2" />
        <polygon points="274,25 266,10 282,10" fill="#D4A843" />
      </svg>
    ),

    // Level 3: Blue Mosque
    3: (
      <svg viewBox="0 0 300 200" className="w-full h-full">
        <rect width="300" height="200" fill="#E8F4FD" />
        <rect x="0" y="175" width="300" height="25" fill="#F5D06C" opacity="0.3" />
        <rect x="50" y="120" width="200" height="60" fill="#FFFFFF" stroke="#5BA3C6" strokeWidth="2" />
        <ellipse cx="150" cy="100" rx="50" ry="40" fill="#5BA3C6" stroke="#3D8AB0" strokeWidth="2" />
        <ellipse cx="90" cy="115" rx="30" ry="25" fill="#87CEEB" stroke="#5BA3C6" strokeWidth="2" />
        <ellipse cx="210" cy="115" rx="30" ry="25" fill="#87CEEB" stroke="#5BA3C6" strokeWidth="2" />
        <ellipse cx="150" cy="60" rx="4" ry="7" fill="#D4A843" />
        <rect x="15" y="40" width="12" height="135" fill="#FFFFFF" stroke="#5BA3C6" strokeWidth="2" />
        <polygon points="21,40 12,25 30,25" fill="#5BA3C6" />
        <rect x="273" y="40" width="12" height="135" fill="#FFFFFF" stroke="#5BA3C6" strokeWidth="2" />
        <polygon points="279,40 270,25 288,25" fill="#5BA3C6" />
      </svg>
    ),

    // Level 4: Masjid al-Haram
    4: (
      <svg viewBox="0 0 300 200" className="w-full h-full">
        <rect width="300" height="200" fill="#E8F4FD" />
        <rect x="20" y="80" width="260" height="100" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="2" />
        <ellipse cx="150" cy="140" rx="60" ry="35" fill="#F5F5F5" stroke="#D4A843" strokeWidth="2" />
        <rect x="125" y="115" width="50" height="50" fill="#1a1a1a" stroke="#D4A843" strokeWidth="2" />
        <rect x="125" y="125" width="50" height="15" fill="#D4A843" />
        <rect x="5" y="30" width="14" height="150" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="2" />
        <polygon points="12,30 2,15 22,15" fill="#2D8B4E" />
        <rect x="281" y="30" width="14" height="150" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="2" />
        <polygon points="288,30 278,15 298,15" fill="#2D8B4E" />
      </svg>
    ),

    // Level 5: Al-Aqsa
    5: (
      <svg viewBox="0 0 300 200" className="w-full h-full">
        <rect width="300" height="200" fill="#E8F4FD" />
        <rect x="0" y="165" width="300" height="35" fill="#E8DCC8" />
        <rect x="30" y="155" width="240" height="15" fill="#D4C4A8" />
        <polygon points="80,155 60,130 60,100 80,75 120,75 140,100 140,130 120,155" fill="#FFFFFF" stroke="#D4A843" strokeWidth="2" />
        <ellipse cx="100" cy="75" rx="35" ry="30" fill="#D4A843" stroke="#B8922E" strokeWidth="2" />
        <ellipse cx="100" cy="45" rx="4" ry="7" fill="#D4A843" />
        <rect x="170" y="110" width="100" height="55" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="2" />
        <ellipse cx="220" cy="105" rx="35" ry="28" fill="#A8A8A8" stroke="#808080" strokeWidth="2" />
        <rect x="25" y="60" width="12" height="105" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="2" />
        <polygon points="31,60 22,45 40,45" fill="#2D8B4E" />
        <rect x="275" y="60" width="12" height="105" fill="#FFFFFF" stroke="#1B5E32" strokeWidth="2" />
        <polygon points="281,60 272,45 290,45" fill="#2D8B4E" />
      </svg>
    ),
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      {illustrations[levelId] || <div className="h-48 bg-gray-200 rounded-lg" />}
    </div>
  );
}

// Star rating with animation
function StarRating({ stars, maxStars = 3 }) {
  return (
    <div className="flex gap-2 justify-center">
      {[...Array(maxStars)].map((_, index) => (
        <motion.div
          key={index}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            delay: 0.5 + index * 0.2,
            type: 'spring',
            stiffness: 200,
          }}
        >
          <Star
            className={`w-10 h-10 sm:w-12 sm:h-12 ${
              index < stars
                ? 'fill-islamic-gold text-islamic-gold'
                : 'fill-none text-gray-300'
            }`}
          />
        </motion.div>
      ))}
    </div>
  );
}

function CompletionScreen() {
  const { levelId } = useParams();
  const navigate = useNavigate();
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const [showConfetti, setShowConfetti] = useState(true);

  const { completedLevels } = useGameStore();
  const level = getLevelById(parseInt(levelId));
  const levelCompletion = completedLevels[parseInt(levelId)];
  const stars = levelCompletion?.stars || 3; // Default to 3 if just completed

  // Get next level
  const nextLevel = levels.find((l) => l.id === parseInt(levelId) + 1);

  // Window size for confetti
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Stop confetti after a while
  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  if (!level) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Level not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-islamic-gold-light via-amber-50 to-islamic-green-light overflow-hidden">
      {/* Confetti celebration */}
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={200}
          colors={['#1B5E32', '#D4A843', '#2D8B4E', '#F5D06C', '#5BA3C6']}
        />
      )}

      <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6">
        {/* Celebration header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-6"
        >
          <h1
            className="text-3xl sm:text-4xl font-bold text-islamic-green mb-2"
            style={{ fontFamily: "'Fredoka One', sans-serif" }}
          >
            Mashallah!
          </h1>
          <p className="text-lg sm:text-xl text-gray-700">
            You built {level.name}!
          </p>
        </motion.div>

        {/* Completed mosque card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-islamic-gold w-full max-w-md"
        >
          {/* Mosque illustration */}
          <div className="bg-gradient-to-b from-sky-100 to-white p-4 sm:p-6">
            <CompletedMosqueIllustration levelId={level.id} />
          </div>

          {/* Mosque name */}
          <div className="bg-islamic-green text-white px-4 py-3 text-center">
            <h2 className="text-xl font-bold">{level.name}</h2>
            <p className="text-green-100 text-sm">
              {level.city}, {level.country} {level.flag}
            </p>
          </div>

          {/* Stars */}
          <div className="p-4 sm:p-6">
            <StarRating stars={stars} />

            {/* Fun fact */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="mt-5 bg-islamic-gold-light/30 rounded-xl p-4"
            >
              <p className="text-sm font-semibold text-islamic-green mb-1">
                Did you know?
              </p>
              <p className="text-gray-700 text-sm leading-relaxed">
                {level.completionFact}
              </p>
            </motion.div>
          </div>

          {/* Action buttons */}
          <div className="p-4 pt-0 space-y-3">
            {nextLevel && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(`/intro/${nextLevel.id}`)}
                className="w-full bg-islamic-green text-white py-3 px-6 rounded-xl
                         font-bold text-lg flex items-center justify-center gap-2
                         shadow-lg hover:shadow-xl transition-shadow"
              >
                Next: {nextLevel.name}
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            )}

            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(`/play/${level.id}`)}
                className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-xl
                         font-semibold flex items-center justify-center gap-2
                         hover:bg-gray-200 transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
                Replay
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/levels')}
                className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-xl
                         font-semibold flex items-center justify-center gap-2
                         hover:bg-gray-200 transition-colors"
              >
                <Home className="w-5 h-5" />
                Levels
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Progress indicator */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-6 text-gray-600 text-sm"
        >
          Level {level.id} of {levels.length} completed
        </motion.p>
      </div>

      {/* Decorative bottom */}
      <div className="fixed bottom-0 left-0 w-full h-2 bg-gradient-to-r from-islamic-green via-islamic-gold to-islamic-green" />
    </div>
  );
}

export default CompletionScreen;
