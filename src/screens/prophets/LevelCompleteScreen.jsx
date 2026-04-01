import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Trophy, ArrowRight, RotateCcw, Home } from 'lucide-react';
import { getLevel, getActForLevel, getProphetLevels } from '../../data/prophets';
import { useProphetsStore } from '../../store/prophetsStore';

/**
 * LevelCompleteScreen
 * Shows when all games in a level are complete
 * Displays lessons learned, stars earned, and rewards
 */

// Animated star component
function AnimatedStar({ filled, delay }) {
  return (
    <motion.div
      initial={{ scale: 0, rotate: -180, opacity: 0 }}
      animate={{ scale: 1, rotate: 0, opacity: 1 }}
      transition={{ delay, type: 'spring', stiffness: 200 }}
    >
      <Star
        className={`w-14 h-14 sm:w-16 sm:h-16 ${
          filled
            ? 'text-islamic-gold fill-islamic-gold drop-shadow-lg'
            : 'text-gray-300 fill-gray-200'
        }`}
      />
    </motion.div>
  );
}

// Lesson card component
function LessonCard({ lessons }) {
  if (!lessons || lessons.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="bg-islamic-green/10 rounded-2xl p-5 mb-6"
    >
      <h3
        className="text-lg font-bold text-islamic-green mb-3 flex items-center gap-2"
        style={{ fontFamily: "'Fredoka One', sans-serif" }}
      >
        <span className="text-2xl">💡</span>
        What We Learned
      </h3>
      <div className="space-y-2">
        {lessons.map((lesson, index) => (
          <motion.p
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 + index * 0.1 }}
            className="text-sm text-islamic-green-dark leading-relaxed pl-4 border-l-2 border-islamic-green/30"
          >
            {lesson}
          </motion.p>
        ))}
      </div>
    </motion.div>
  );
}

// Reward unlocked component
function RewardUnlocked({ reward }) {
  if (!reward) return null;

  const rewardIcons = {
    card: '🎴',
    badge: '🏅',
    certificate: '📜',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, type: 'spring' }}
      className="bg-islamic-gold/20 border-2 border-islamic-gold rounded-2xl p-4 mb-6 text-center"
    >
      <motion.div
        animate={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="text-4xl mb-2"
      >
        {rewardIcons[reward.type] || '🎁'}
      </motion.div>
      <p className="text-sm font-semibold text-islamic-gold-dark">Reward Unlocked!</p>
      <p className="text-islamic-green font-bold">{reward.name}</p>
    </motion.div>
  );
}

function LevelCompleteScreen() {
  const navigate = useNavigate();
  const { prophetId, levelId } = useParams();
  const levelIdNum = parseInt(levelId);

  const {
    getLevelProgress,
    completeLevel,
    addCollectedItem,
    getProphetProgress,
  } = useProphetsStore();

  const level = getLevel(prophetId, levelIdNum);
  const act = getActForLevel(prophetId, levelIdNum);
  const allLevels = getProphetLevels(prophetId);
  const prophetProgress = getProphetProgress(prophetId);
  const levelProgress = getLevelProgress(prophetId, levelIdNum);

  // Calculate stars (average from all games)
  const totalStars = levelProgress?.stars || 0;
  const gameCount = level?.games?.length || 1;
  const averageStars = Math.round(totalStars / gameCount);
  const displayStars = Math.min(3, Math.max(1, averageStars));

  // Collect all lessons from games
  const lessons = level?.games?.map((game) => game.lesson).filter(Boolean) || [];

  // Check if there's a next level
  const hasNextLevel = levelIdNum < allLevels.length;
  const nextLevelId = levelIdNum + 1;

  // Mark level as complete on mount
  useEffect(() => {
    if (level && prophetId) {
      completeLevel(prophetId, levelIdNum);

      // Add any rewards
      if (level.reward) {
        addCollectedItem(prophetId, {
          ...level.reward,
          levelId: levelIdNum,
        });
      }
    }
  }, [level, prophetId, levelIdNum, completeLevel, addCollectedItem]);

  // Handle invalid level
  if (!level) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white flex items-center justify-center">
        <div className="text-center p-8">
          <h1 className="text-2xl font-bold text-islamic-green mb-4">Level not found</h1>
          <button
            onClick={() => navigate(`/prophet/${prophetId}`)}
            className="text-islamic-green underline"
          >
            Back to Journey
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-islamic-green/5 flex flex-col">
      {/* Confetti-like decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: '100vh', opacity: [0, 1, 1, 0] }}
            transition={{
              delay: i * 0.3,
              duration: 4,
              repeat: Infinity,
              repeatDelay: 2,
            }}
            className="absolute"
            style={{ left: `${15 + i * 15}%` }}
          >
            <Star className="w-6 h-6 text-islamic-gold/40" />
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center max-w-lg mx-auto w-full px-4 py-8">
        {/* Trophy icon */}
        <motion.div
          initial={{ scale: 0, y: -50 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
          className="mb-4"
        >
          <div className="w-20 h-20 rounded-full bg-islamic-gold/20 flex items-center justify-center">
            <Trophy className="w-10 h-10 text-islamic-gold" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-bold text-islamic-green text-center mb-2"
          style={{ fontFamily: "'Fredoka One', sans-serif" }}
        >
          Level Complete!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-gray-600 text-center mb-6"
        >
          You finished "{level.title}"
        </motion.p>

        {/* Stars */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <AnimatedStar filled={displayStars >= 1} delay={0.5} />
          <AnimatedStar filled={displayStars >= 2} delay={0.65} />
          <AnimatedStar filled={displayStars >= 3} delay={0.8} />
        </motion.div>

        {/* Reward if any */}
        <RewardUnlocked reward={level.reward} />

        {/* Lessons learned */}
        <LessonCard lessons={lessons.slice(0, 3)} />

        {/* Action buttons */}
        <div className="w-full space-y-3">
          {hasNextLevel ? (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/prophet/${prophetId}/level/${nextLevelId}/intro`)}
              className="w-full py-4 bg-islamic-green text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg"
              style={{ fontFamily: "'Fredoka One', sans-serif" }}
            >
              Next Level
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          ) : (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/prophet/${prophetId}`)}
              className="w-full py-4 bg-islamic-gold text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg"
              style={{ fontFamily: "'Fredoka One', sans-serif" }}
            >
              <Trophy className="w-5 h-5" />
              Journey Complete!
            </motion.button>
          )}

          <div className="flex gap-3">
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/prophet/${prophetId}/level/${levelId}/intro`)}
              className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Replay
            </motion.button>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/prophet/${prophetId}`)}
              className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold flex items-center justify-center gap-2"
            >
              <Home className="w-4 h-4" />
              Journey Map
            </motion.button>
          </div>
        </div>
      </main>

      {/* Bottom border */}
      <div className="h-2 bg-gradient-to-r from-islamic-green via-islamic-gold to-islamic-green" />
    </div>
  );
}

export default LevelCompleteScreen;
