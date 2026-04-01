import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Lock, Check, Star, Gamepad2, ChevronRight } from 'lucide-react';
import { useProphetsStore, nuhLevels, nuhActs } from '../../store/prophetsStore';

// Level card component - self-contained with node + text
function LevelCard({ level, status, isLeft, onClick, index }) {
  const isCompleted = status === 'completed';
  const isCurrent = status === 'current';
  const isLocked = status === 'locked';

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className={`flex items-center gap-3 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
    >
      {/* Level node */}
      <motion.button
        onClick={!isLocked ? onClick : undefined}
        disabled={isLocked}
        whileHover={!isLocked ? { scale: 1.1 } : {}}
        whileTap={!isLocked ? { scale: 0.95 } : {}}
        className={`
          relative flex-shrink-0
          w-14 h-14 rounded-full
          flex items-center justify-center
          border-4 shadow-lg
          transition-all duration-300
          ${isCompleted
            ? 'bg-gradient-to-br from-islamic-gold to-amber-600 border-amber-300 cursor-pointer'
            : isCurrent
              ? 'bg-gradient-to-br from-islamic-green to-islamic-green-dark border-green-300 cursor-pointer'
              : 'bg-gradient-to-br from-gray-300 to-gray-400 border-gray-200 cursor-not-allowed'
          }
        `}
      >
        {/* Glow effect for current level */}
        {isCurrent && (
          <motion.div
            className="absolute inset-0 rounded-full bg-islamic-green"
            animate={{ opacity: [0.2, 0.4, 0.2], scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}

        {/* Content */}
        <div className="relative z-10">
          {isCompleted ? (
            <Check className="w-6 h-6 text-white" strokeWidth={3} />
          ) : isLocked ? (
            <Lock className="w-5 h-5 text-gray-500" />
          ) : (
            <span
              className="text-xl font-bold text-white"
              style={{ fontFamily: "'Fredoka One', sans-serif" }}
            >
              {level.id}
            </span>
          )}
        </div>

        {/* Stars indicator for completed levels */}
        {isCompleted && (
          <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 flex gap-0.5">
            {[1, 2, 3].map((star) => (
              <Star
                key={star}
                className="w-3 h-3 text-yellow-300 fill-yellow-300"
              />
            ))}
          </div>
        )}
      </motion.button>

      {/* Level info card */}
      <motion.button
        onClick={!isLocked ? onClick : undefined}
        disabled={isLocked}
        whileHover={!isLocked ? { scale: 1.02, x: isLeft ? 5 : -5 } : {}}
        whileTap={!isLocked ? { scale: 0.98 } : {}}
        className={`
          flex-1 max-w-[200px] p-3 rounded-xl shadow-md
          text-left transition-all duration-300
          ${isLocked
            ? 'bg-gray-100 cursor-not-allowed'
            : isCurrent
              ? 'bg-white border-2 border-islamic-green cursor-pointer hover:shadow-lg'
              : 'bg-white border border-gray-200 cursor-pointer hover:shadow-lg'
          }
        `}
      >
        <h3
          className={`font-bold text-sm leading-tight mb-1 ${
            isLocked ? 'text-gray-400' : 'text-islamic-green-dark'
          }`}
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          {level.title}
        </h3>
        <div className={`flex items-center gap-1 text-xs ${isLocked ? 'text-gray-300' : 'text-gray-500'}`}>
          <Gamepad2 className="w-3 h-3" />
          <span>{level.miniGames} game{level.miniGames > 1 ? 's' : ''}</span>
        </div>

        {/* Play indicator for current/completed */}
        {!isLocked && (
          <div className="flex items-center gap-1 mt-1">
            <span className={`text-xs font-medium ${isCurrent ? 'text-islamic-green' : 'text-islamic-gold'}`}>
              {isCurrent ? 'Play Now' : 'Replay'}
            </span>
            <ChevronRight className={`w-3 h-3 ${isCurrent ? 'text-islamic-green' : 'text-islamic-gold'}`} />
          </div>
        )}
      </motion.button>
    </motion.div>
  );
}

// Act header component
function ActHeader({ act }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex justify-center my-4"
    >
      <div
        className={`
          px-4 py-2 rounded-full shadow-md
          bg-gradient-to-r ${act.color}
        `}
      >
        <span
          className="text-xs font-bold text-white uppercase tracking-wider"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          Act {act.id}: {act.name}
        </span>
      </div>
    </motion.div>
  );
}

// Connector line between levels
function Connector({ fromLeft, toLeft }) {
  const isSameSide = fromLeft === toLeft;

  return (
    <div className="flex justify-center my-1">
      <svg width="120" height="40" viewBox="0 0 120 40" className="overflow-visible">
        <defs>
          <linearGradient id="connectorGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1B5E32" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#2D8B4E" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        {isSameSide ? (
          // Straight down
          <path
            d="M60,0 L60,40"
            stroke="url(#connectorGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="8 4"
            fill="none"
          />
        ) : (
          // Curved path
          <path
            d={fromLeft
              ? "M40,0 Q40,20 80,20 Q120,20 80,40"
              : "M80,0 Q80,20 40,20 Q0,20 40,40"
            }
            stroke="url(#connectorGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="8 4"
            fill="none"
          />
        )}
      </svg>
    </div>
  );
}

// Level info modal
function LevelInfoModal({ level, status, onClose, onPlay }) {
  const isLocked = status === 'locked';

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/40 z-40"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 50, scale: 0.95 }}
        className="fixed bottom-4 left-4 right-4 z-50 max-w-md mx-auto"
      >
        <div
          className={`
            rounded-2xl p-5 shadow-2xl border-2
            ${isLocked ? 'bg-gray-50 border-gray-300' : 'bg-white border-islamic-gold'}
          `}
        >
          <div className="flex items-start gap-4">
            {/* Level number badge */}
            <div
              className={`
                w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0
                ${isLocked
                  ? 'bg-gray-300'
                  : status === 'completed'
                    ? 'bg-islamic-gold'
                    : 'bg-islamic-green'
                }
              `}
            >
              {isLocked ? (
                <Lock className="w-6 h-6 text-gray-500" />
              ) : (
                <span
                  className="text-xl font-bold text-white"
                  style={{ fontFamily: "'Fredoka One', sans-serif" }}
                >
                  {level.id}
                </span>
              )}
            </div>

            {/* Level details */}
            <div className="flex-1 min-w-0">
              <h3
                className={`text-lg font-bold ${isLocked ? 'text-gray-500' : 'text-islamic-green'}`}
                style={{ fontFamily: "'Fredoka One', sans-serif" }}
              >
                {level.title}
              </h3>
              <p
                className="text-sm text-gray-600 mt-1 line-clamp-2"
                style={{ fontFamily: "'Nunito', sans-serif" }}
              >
                {level.story}
              </p>
              <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                <Gamepad2 className="w-4 h-4" />
                <span>{level.miniGames} mini-game{level.miniGames > 1 ? 's' : ''}</span>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 mt-4">
            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-xl font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              Close
            </button>
            {!isLocked && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onPlay}
                className={`
                  flex-1 py-3 rounded-xl font-bold text-white
                  ${status === 'completed'
                    ? 'bg-islamic-gold hover:bg-amber-600'
                    : 'bg-islamic-green hover:bg-islamic-green-dark'
                  }
                `}
                style={{ fontFamily: "'Fredoka One', sans-serif" }}
              >
                {status === 'completed' ? 'Play Again' : 'Start Level'}
              </motion.button>
            )}
          </div>
        </div>
      </motion.div>
    </>
  );
}

function ProphetJourneyScreen() {
  const navigate = useNavigate();
  const { prophetId = 'nuh' } = useParams();
  const { isLevelCompleted, isLevelUnlocked, getProphetProgress } = useProphetsStore();

  const [selectedLevel, setSelectedLevel] = useState(null);

  // For now, only support Nuh (will expand later)
  const levels = nuhLevels;
  const acts = nuhActs;
  const progress = getProphetProgress(prophetId);

  // Get level status
  const getStatus = (levelId) => {
    if (isLevelCompleted(prophetId, levelId)) return 'completed';
    if (isLevelUnlocked(prophetId, levelId)) return 'current';
    return 'locked';
  };

  // Get act for a level
  const getActForLevel = (levelId) => {
    return acts.find((act) => act.levels.includes(levelId));
  };

  // Check if this is the first level of an act
  const isFirstLevelOfAct = (levelId) => {
    const act = getActForLevel(levelId);
    return act && act.levels[0] === levelId;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-blue-50 to-amber-50">
      {/* Header - matching existing screens */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-30 bg-white/80 backdrop-blur-md shadow-sm"
      >
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate('/prophets')}
            className="p-2 rounded-full bg-islamic-green/10 hover:bg-islamic-green/20 transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-islamic-green" />
          </motion.button>

          <div className="flex-1">
            <h1
              className="text-xl sm:text-2xl font-bold text-islamic-green"
              style={{ fontFamily: "'Fredoka One', sans-serif" }}
            >
              Prophet Nuh
            </h1>
            <p className="text-sm text-gray-500">
              {progress?.completedLevels.length || 0}/{levels.length} Levels Completed
            </p>
          </div>

          {/* Stars counter */}
          <div className="flex items-center gap-1.5 bg-islamic-gold/10 rounded-full px-3 py-1.5">
            <Star className="w-5 h-5 text-islamic-gold fill-islamic-gold" />
            <span className="font-bold text-islamic-green text-sm">
              {progress?.totalStars || 0}
            </span>
          </div>
        </div>
      </motion.header>

      {/* Journey map */}
      <main className="max-w-md mx-auto px-4 py-6 pb-20">
        {levels.map((level, index) => {
          const status = getStatus(level.id);
          const showActHeader = isFirstLevelOfAct(level.id);
          const act = getActForLevel(level.id);
          const isLeft = index % 2 === 0;
          const prevIsLeft = index > 0 ? (index - 1) % 2 === 0 : true;

          return (
            <React.Fragment key={level.id}>
              {/* Act header */}
              {showActHeader && <ActHeader act={act} />}

              {/* Connector from previous level */}
              {index > 0 && !showActHeader && (
                <Connector fromLeft={prevIsLeft} toLeft={isLeft} />
              )}

              {/* Level card */}
              <div className={`flex ${isLeft ? 'justify-start' : 'justify-end'}`}>
                <LevelCard
                  level={level}
                  status={status}
                  isLeft={isLeft}
                  index={index}
                  onClick={() => setSelectedLevel(level)}
                />
              </div>
            </React.Fragment>
          );
        })}

        {/* End marker - Journey complete */}
        <div className="flex justify-center mt-8">
          <Connector fromLeft={levels.length % 2 !== 0} toLeft={true} />
        </div>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, type: 'spring' }}
          className="flex flex-col items-center"
        >
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-islamic-gold to-amber-600 border-4 border-amber-300 shadow-xl flex items-center justify-center">
            <span className="text-2xl">🏆</span>
          </div>
          <p
            className="text-sm font-bold text-islamic-gold-dark mt-2"
            style={{ fontFamily: "'Fredoka One', sans-serif" }}
          >
            Journey Complete!
          </p>
        </motion.div>
      </main>

      {/* Level info modal */}
      <AnimatePresence>
        {selectedLevel && (
          <LevelInfoModal
            level={selectedLevel}
            status={getStatus(selectedLevel.id)}
            onClose={() => setSelectedLevel(null)}
            onPlay={() => {
              navigate(`/prophet/${prophetId}/level/${selectedLevel.id}/intro`);
            }}
          />
        )}
      </AnimatePresence>

      {/* Bottom decorative border */}
      <div className="fixed bottom-0 left-0 w-full h-2 bg-gradient-to-r from-islamic-green via-islamic-gold to-islamic-green z-30" />
    </div>
  );
}

export default ProphetJourneyScreen;
