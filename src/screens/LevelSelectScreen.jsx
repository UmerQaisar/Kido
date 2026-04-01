import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Lock, Star } from 'lucide-react';
import { levels } from '../data/levels';
import { useGameStore } from '../store';

// Simple mosque silhouette thumbnails for each level
function MosqueThumbnail({ levelId, className = '' }) {
  const thumbnails = {
    // Masjid al-Nabawi - Large green dome + one minaret (simplified)
    1: (
      <svg viewBox="0 0 100 70" className={className}>
        {/* Minaret behind dome (left) */}
        <rect x="8" y="15" width="12" height="50" fill="currentColor" opacity="0.7" />
        <rect x="6" y="28" width="16" height="3" fill="currentColor" opacity="0.8" />
        <rect x="10" y="8" width="8" height="10" fill="currentColor" opacity="0.7" />
        <polygon points="14,8 10,4 18,4" fill="currentColor" opacity="0.8" />
        {/* Building base */}
        <rect x="5" y="58" width="90" height="12" fill="currentColor" opacity="0.5" />
        {/* Dome base/drum */}
        <rect x="25" y="52" width="60" height="8" fill="currentColor" opacity="0.8" />
        {/* Large green dome (dominant) */}
        <path d="M25,52 Q25,18 55,12 Q85,18 85,52 Z" fill="currentColor" />
        {/* Finial */}
        <ellipse cx="55" cy="10" rx="3" ry="4" fill="currentColor" />
        <circle cx="55" cy="5" r="2" fill="currentColor" />
      </svg>
    ),
    // Faisal Mosque - Tent shape with tall minarets
    2: (
      <svg viewBox="0 0 100 60" className={className}>
        <polygon points="50,10 20,55 80,55" fill="currentColor" opacity="0.9" />
        <rect x="10" y="10" width="4" height="50" fill="currentColor" />
        <rect x="86" y="10" width="4" height="50" fill="currentColor" />
        <polygon points="12,10 10,3 14,3" fill="currentColor" />
        <polygon points="88,10 86,3 90,3" fill="currentColor" />
      </svg>
    ),
    // Blue Mosque - Multiple domes with 6 minarets
    3: (
      <svg viewBox="0 0 100 60" className={className}>
        <rect x="20" y="40" width="60" height="20" fill="currentColor" opacity="0.7" />
        <ellipse cx="50" cy="35" rx="18" ry="14" fill="currentColor" />
        <ellipse cx="30" cy="42" rx="10" ry="8" fill="currentColor" opacity="0.9" />
        <ellipse cx="70" cy="42" rx="10" ry="8" fill="currentColor" opacity="0.9" />
        <rect x="8" y="15" width="4" height="45" fill="currentColor" />
        <rect x="25" y="20" width="3" height="40" fill="currentColor" />
        <rect x="72" y="20" width="3" height="40" fill="currentColor" />
        <rect x="88" y="15" width="4" height="45" fill="currentColor" />
        <polygon points="10,15 8,8 12,8" fill="currentColor" />
        <polygon points="90,15 88,8 92,8" fill="currentColor" />
      </svg>
    ),
    // Masjid al-Haram - Kaaba in center with surrounding structure
    4: (
      <svg viewBox="0 0 100 60" className={className}>
        <rect x="10" y="30" width="80" height="30" fill="currentColor" opacity="0.5" />
        <rect x="40" y="35" width="20" height="20" fill="currentColor" />
        <ellipse cx="50" cy="40" rx="25" ry="12" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.7" />
        <rect x="5" y="15" width="4" height="45" fill="currentColor" />
        <rect x="91" y="15" width="4" height="45" fill="currentColor" />
        <rect x="25" y="20" width="3" height="40" fill="currentColor" />
        <rect x="72" y="20" width="3" height="40" fill="currentColor" />
        <polygon points="7,15 5,8 9,8" fill="currentColor" />
        <polygon points="93,15 91,8 95,8" fill="currentColor" />
      </svg>
    ),
    // Al-Aqsa - Golden dome + Silver dome
    5: (
      <svg viewBox="0 0 100 60" className={className}>
        <rect x="10" y="40" width="35" height="20" fill="currentColor" opacity="0.7" />
        <rect x="55" y="40" width="35" height="20" fill="currentColor" opacity="0.7" />
        <ellipse cx="27" cy="38" rx="14" ry="12" fill="currentColor" />
        <ellipse cx="72" cy="40" rx="12" ry="10" fill="currentColor" opacity="0.8" />
        <rect x="5" y="20" width="4" height="40" fill="currentColor" />
        <rect x="45" y="25" width="3" height="35" fill="currentColor" />
        <rect x="91" y="20" width="4" height="40" fill="currentColor" />
        <polygon points="7,20 5,13 9,13" fill="currentColor" />
        <polygon points="93,20 91,13 95,13" fill="currentColor" />
      </svg>
    ),
  };

  return thumbnails[levelId] || null;
}

// Star rating display component
function StarRating({ stars, maxStars = 3 }) {
  return (
    <div className="flex gap-1">
      {[...Array(maxStars)].map((_, index) => (
        <Star
          key={index}
          className={`w-5 h-5 sm:w-6 sm:h-6 ${
            index < stars
              ? 'fill-islamic-gold text-islamic-gold'
              : 'fill-none text-gray-300'
          }`}
        />
      ))}
    </div>
  );
}

// Level card component
function LevelCard({ level, isUnlocked, isCompleted, stars, onClick }) {
  const [showLockedMessage, setShowLockedMessage] = useState(false);

  const handleClick = () => {
    if (isUnlocked) {
      onClick();
    } else {
      setShowLockedMessage(true);
      setTimeout(() => setShowLockedMessage(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: level.id * 0.1 }}
      whileHover={isUnlocked ? { scale: 1.03 } : {}}
      whileTap={isUnlocked ? { scale: 0.98 } : {}}
      onClick={handleClick}
      className={`relative rounded-2xl p-4 sm:p-5 cursor-pointer transition-all duration-300
        ${isUnlocked
          ? 'bg-white shadow-lg hover:shadow-xl border-2 border-islamic-gold-light'
          : 'bg-gray-100 shadow-md border-2 border-gray-200'
        }
        ${!isUnlocked ? 'opacity-70' : ''}
      `}
    >
      {/* Lock overlay for locked levels */}
      {!isUnlocked && (
        <div className="absolute inset-0 bg-gray-400/20 backdrop-blur-[2px] rounded-2xl flex items-center justify-center z-10">
          <div className="bg-white/90 rounded-full p-3 shadow-lg">
            <Lock className="w-6 h-6 sm:w-8 sm:h-8 text-gray-500" />
          </div>
        </div>
      )}

      {/* Locked message tooltip */}
      <AnimatePresence>
        {showLockedMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute -top-12 left-1/2 -translate-x-1/2 bg-islamic-green text-white
                       text-sm px-4 py-2 rounded-lg shadow-lg whitespace-nowrap z-20"
          >
            Complete the previous level to unlock!
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2
                          w-3 h-3 bg-islamic-green rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-4">
        {/* Level number badge */}
        <div className={`flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center
          text-xl sm:text-2xl font-bold
          ${isUnlocked
            ? 'bg-gradient-to-br from-islamic-green to-islamic-green-light text-white'
            : 'bg-gray-300 text-gray-500'
          }`}
        >
          {level.id}
        </div>

        {/* Mosque thumbnail */}
        <div className={`flex-shrink-0 w-16 h-12 sm:w-20 sm:h-14 ${isUnlocked ? 'text-islamic-green' : 'text-gray-400'}`}>
          <MosqueThumbnail levelId={level.id} className="w-full h-full" />
        </div>

        {/* Level info */}
        <div className="flex-grow min-w-0">
          <h3 className={`font-bold text-base sm:text-lg truncate
            ${isUnlocked ? 'text-islamic-green' : 'text-gray-500'}`}
          >
            {level.subtitle || level.name}
          </h3>
          <p className={`text-sm truncate ${isUnlocked ? 'text-gray-600' : 'text-gray-400'}`}>
            {level.city}, {level.country}
          </p>
          <span className="text-lg sm:text-xl">{level.flag}</span>
        </div>

        {/* Stars */}
        <div className="flex-shrink-0">
          {isCompleted ? (
            <StarRating stars={stars} />
          ) : isUnlocked ? (
            <StarRating stars={0} />
          ) : (
            <div className="w-16 sm:w-20" />
          )}
        </div>
      </div>

      {/* Difficulty indicator */}
      <div className="mt-3 flex items-center gap-2">
        <span className={`text-xs sm:text-sm ${isUnlocked ? 'text-gray-500' : 'text-gray-400'}`}>
          Pieces:
        </span>
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${
                i < Math.ceil(level.totalPieces / 6)
                  ? isUnlocked
                    ? 'bg-islamic-gold'
                    : 'bg-gray-400'
                  : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
        <span className={`text-xs sm:text-sm ${isUnlocked ? 'text-gray-500' : 'text-gray-400'}`}>
          {level.totalPieces} pieces
        </span>
      </div>
    </motion.div>
  );
}

function LevelSelectScreen() {
  const navigate = useNavigate();
  const { unlockedLevels, completedLevels } = useGameStore();

  const isLevelUnlocked = (levelId) => unlockedLevels.includes(levelId);
  const isLevelCompleted = (levelId) => !!completedLevels[levelId];
  const getLevelStars = (levelId) => completedLevels[levelId]?.stars || 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-amber-50 to-white">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-30 bg-white/80 backdrop-blur-md shadow-sm"
      >
        <div className="max-w-4xl mx-auto px-4 py-3 sm:py-4 flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate('/')}
            className="p-2 rounded-full bg-islamic-green/10 hover:bg-islamic-green/20 transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-islamic-green" />
          </motion.button>
          <h1 className="text-2xl sm:text-3xl font-bold text-islamic-green"
              style={{ fontFamily: "'Fredoka One', sans-serif" }}>
            Choose a Mosque
          </h1>
        </div>
      </motion.header>

      {/* Level cards */}
      <main className="max-w-4xl mx-auto px-4 py-6 sm:py-8">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center text-gray-600 mb-6 sm:mb-8 text-base sm:text-lg"
        >
          Build famous mosques from around the world!
        </motion.p>

        {/* Cards grid - single column on mobile, can be 2 columns on larger screens */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {levels.map((level) => (
            <LevelCard
              key={level.id}
              level={level}
              isUnlocked={isLevelUnlocked(level.id)}
              isCompleted={isLevelCompleted(level.id)}
              stars={getLevelStars(level.id)}
              onClick={() => navigate(`/intro/${level.id}`)}
            />
          ))}
        </div>

        {/* Progress summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 sm:mt-10 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-white rounded-full px-5 py-3 shadow-md border border-islamic-gold-light">
            <Star className="w-5 h-5 fill-islamic-gold text-islamic-gold" />
            <span className="text-islamic-green font-semibold">
              {Object.values(completedLevels).reduce((sum, l) => sum + l.stars, 0)} / 15 Stars
            </span>
          </div>
        </motion.div>
      </main>

      {/* Decorative bottom pattern */}
      <div className="fixed bottom-0 left-0 w-full h-2 bg-gradient-to-r from-islamic-green via-islamic-gold to-islamic-green" />
    </div>
  );
}

export default LevelSelectScreen;
