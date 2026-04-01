import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Pause, Play, X, Star, HelpCircle } from 'lucide-react';

/**
 * MiniGameContainer
 * Wrapper component for all mini-games in Prophet Stories
 * Provides consistent header, pause functionality, and completion handling
 */

// Pause menu overlay
function PauseMenu({ onResume, onQuit, onRestart }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl"
      >
        <h2
          className="text-2xl font-bold text-islamic-green text-center mb-6"
          style={{ fontFamily: "'Fredoka One', sans-serif" }}
        >
          Game Paused
        </h2>

        <div className="space-y-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onResume}
            className="w-full py-3 bg-islamic-green text-white rounded-xl font-bold flex items-center justify-center gap-2"
          >
            <Play className="w-5 h-5" />
            Resume
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onRestart}
            className="w-full py-3 bg-islamic-gold text-white rounded-xl font-bold"
          >
            Restart Game
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onQuit}
            className="w-full py-3 bg-gray-200 text-gray-700 rounded-xl font-bold"
          >
            Quit to Level
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Game completion overlay
function CompletionOverlay({ stars, lesson, onContinue }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 15 }}
        className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl text-center"
      >
        {/* Stars */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="flex justify-center gap-2 mb-4"
        >
          {[1, 2, 3].map((star, index) => (
            <motion.div
              key={star}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3 + index * 0.15, type: 'spring' }}
            >
              <Star
                className={`w-12 h-12 ${
                  star <= stars
                    ? 'text-islamic-gold fill-islamic-gold'
                    : 'text-gray-300 fill-gray-200'
                }`}
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-2xl font-bold text-islamic-green mb-2"
          style={{ fontFamily: "'Fredoka One', sans-serif" }}
        >
          {stars === 3 ? 'Perfect!' : stars === 2 ? 'Great Job!' : 'Good Work!'}
        </motion.h2>

        {/* Lesson learned */}
        {lesson && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-islamic-green/10 rounded-xl p-4 mb-6"
          >
            <p className="text-sm font-medium text-islamic-green-dark flex items-start gap-2">
              <span className="text-lg">💡</span>
              <span>{lesson}</span>
            </p>
          </motion.div>
        )}

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onContinue}
          className="w-full py-4 bg-islamic-green text-white rounded-xl font-bold text-lg"
          style={{ fontFamily: "'Fredoka One', sans-serif" }}
        >
          Continue
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

// Instructions modal
function InstructionsModal({ title, instructions, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl p-5 w-full max-w-sm shadow-2xl"
      >
        <div className="flex items-center justify-between mb-4">
          <h3
            className="text-lg font-bold text-islamic-green"
            style={{ fontFamily: "'Fredoka One', sans-serif" }}
          >
            How to Play
          </h3>
          <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-gray-600 text-sm leading-relaxed">{instructions}</p>

        <button
          onClick={onClose}
          className="w-full mt-4 py-2 bg-islamic-green text-white rounded-lg font-semibold"
        >
          Got it!
        </button>
      </motion.div>
    </motion.div>
  );
}

function MiniGameContainer({
  // Game metadata
  title,
  instructions,
  lesson,
  gameNumber,
  totalGames,

  // Navigation
  prophetId,
  levelId,

  // Callbacks
  onComplete, // Called when game is completed with stars
  onRestart,  // Optional: custom restart handler

  // Content
  children,

  // Optional customization
  hideHeader = false,
  hideProgress = false,
  backgroundColor = 'bg-gradient-to-b from-sky-100 to-white',
  showCompletionOverlay = true, // Set to false for games with their own completion UI
}) {
  const navigate = useNavigate();
  const [isPaused, setIsPaused] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [earnedStars, setEarnedStars] = useState(0);

  // Handle game completion
  const handleGameComplete = (stars = 3) => {
    if (showCompletionOverlay) {
      setEarnedStars(stars);
      setIsComplete(true);
    } else {
      // Directly call onComplete for games with their own completion UI
      if (onComplete) {
        onComplete(stars);
      }
    }
  };

  // Handle continue after completion
  const handleContinue = () => {
    if (onComplete) {
      onComplete(earnedStars);
    }
  };

  // Handle quit to level
  const handleQuit = () => {
    navigate(`/prophet/${prophetId}/level/${levelId}/intro`);
  };

  // Handle restart
  const handleRestart = () => {
    setIsPaused(false);
    if (onRestart) {
      onRestart();
    } else {
      // Default: reload the page
      window.location.reload();
    }
  };

  return (
    <div className={`min-h-screen ${backgroundColor} flex flex-col`}>
      {/* Header */}
      {!hideHeader && (
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md shadow-sm">
          <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
            {/* Left side: Back/Pause */}
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsPaused(true)}
                className="p-2 rounded-full bg-islamic-green/10 hover:bg-islamic-green/20"
              >
                <Pause className="w-5 h-5 text-islamic-green" />
              </motion.button>
            </div>

            {/* Center: Title */}
            <div className="text-center flex-1 mx-2">
              <h1
                className="text-lg font-bold text-islamic-green truncate"
                style={{ fontFamily: "'Fredoka One', sans-serif" }}
              >
                {title}
              </h1>
              {!hideProgress && totalGames > 1 && (
                <p className="text-xs text-gray-500">
                  Game {gameNumber} of {totalGames}
                </p>
              )}
            </div>

            {/* Right side: Help */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowInstructions(true)}
              className="p-2 rounded-full bg-islamic-gold/10 hover:bg-islamic-gold/20"
            >
              <HelpCircle className="w-5 h-5 text-islamic-gold" />
            </motion.button>
          </div>

          {/* Progress bar */}
          {!hideProgress && totalGames > 1 && (
            <div className="h-1 bg-gray-200">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((gameNumber - 1) / totalGames) * 100}%` }}
                className="h-full bg-islamic-green"
              />
            </div>
          )}
        </header>
      )}

      {/* Game content */}
      <main className="flex-1 flex flex-col">
        {/* Pass handleGameComplete to children */}
        {typeof children === 'function'
          ? children({ onComplete: handleGameComplete })
          : React.cloneElement(children, { onComplete: handleGameComplete })}
      </main>

      {/* Modals */}
      <AnimatePresence>
        {isPaused && (
          <PauseMenu
            onResume={() => setIsPaused(false)}
            onQuit={handleQuit}
            onRestart={handleRestart}
          />
        )}

        {showInstructions && (
          <InstructionsModal
            title={title}
            instructions={instructions}
            onClose={() => setShowInstructions(false)}
          />
        )}
      </AnimatePresence>

      {/* Completion overlay */}
      <AnimatePresence>
        {isComplete && (
          <CompletionOverlay
            stars={earnedStars}
            lesson={lesson}
            onContinue={handleContinue}
          />
        )}
      </AnimatePresence>

      {/* Bottom border */}
      <div className="h-2 bg-gradient-to-r from-islamic-green via-islamic-gold to-islamic-green" />
    </div>
  );
}

export default MiniGameContainer;
