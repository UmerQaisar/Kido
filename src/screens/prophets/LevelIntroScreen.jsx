import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, Gamepad2, ChevronRight } from 'lucide-react';
import { getLevel, getActForLevel } from '../../data/prophets';
import { useProphetsStore } from '../../store/prophetsStore';

/**
 * LevelIntroScreen
 * Shows the story introduction before starting level games
 * Features animated narrated panels that advance on tap
 */

// Story panel component
function StoryPanel({ text, isActive, onTap }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: isActive ? 1 : 0.3, y: isActive ? 0 : 10 }}
      className={`p-6 rounded-2xl ${isActive ? 'bg-white shadow-lg' : 'bg-white/50'}`}
      onClick={onTap}
    >
      <p
        className="text-lg text-gray-700 leading-relaxed"
        style={{ fontFamily: "'Nunito', sans-serif" }}
      >
        {text}
      </p>

      {isActive && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-sm text-islamic-green mt-3 flex items-center gap-1"
        >
          Tap to continue <ChevronRight className="w-4 h-4" />
        </motion.p>
      )}
    </motion.div>
  );
}

// Game preview card
function GamePreviewCard({ game, index, isCompleted }) {
  const gameTypeIcons = {
    quiz: '❓',
    choice: '🎭',
    sequence: '🔢',
    memory: '🎴',
    hidden: '🔍',
    puzzle: '🧩',
    action: '👆',
    build: '🔨',
    sort: '📦',
    runner: '🏃',
    maze: '🗺️',
    color: '🎨',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 * index }}
      className={`
        flex items-center gap-3 p-3 rounded-xl
        ${isCompleted ? 'bg-islamic-green/10' : 'bg-gray-50'}
      `}
    >
      <div
        className={`
          w-10 h-10 rounded-full flex items-center justify-center text-lg
          ${isCompleted ? 'bg-islamic-green text-white' : 'bg-white shadow'}
        `}
      >
        {isCompleted ? '✓' : gameTypeIcons[game.type] || '🎮'}
      </div>
      <div className="flex-1">
        <p className={`font-semibold text-sm ${isCompleted ? 'text-islamic-green' : 'text-gray-700'}`}>
          {game.title}
        </p>
        <p className="text-xs text-gray-500 capitalize">{game.type} game</p>
      </div>
    </motion.div>
  );
}

function LevelIntroScreen() {
  const navigate = useNavigate();
  const { prophetId, levelId } = useParams();
  const levelIdNum = parseInt(levelId);

  const { getLevelProgress } = useProphetsStore();

  const level = getLevel(prophetId, levelIdNum);
  const act = getActForLevel(prophetId, levelIdNum);
  const levelProgress = getLevelProgress(prophetId, levelIdNum);

  const [currentPanel, setCurrentPanel] = useState(0);
  const [showGames, setShowGames] = useState(false);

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

  // Create story panels from level intro
  const storyPanels = [
    level.story,
    level.introText || "Let's begin this part of the journey...",
  ];

  // Handle panel tap
  const handlePanelTap = () => {
    if (currentPanel < storyPanels.length - 1) {
      setCurrentPanel(currentPanel + 1);
    } else {
      setShowGames(true);
    }
  };

  // Start the level
  const handleStartLevel = () => {
    // Find the first uncompleted game
    const firstUncompletedGame = level.games.find(
      (game) => !levelProgress.completedGames.includes(game.id)
    );
    const gameId = firstUncompletedGame ? firstUncompletedGame.id : 1;
    navigate(`/prophet/${prophetId}/level/${levelId}/game/${gameId}`);
  };

  const completedGames = levelProgress.completedGames || [];
  const allGamesComplete = completedGames.length >= level.games.length;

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
            onClick={() => navigate(`/prophet/${prophetId}`)}
            className="p-2 rounded-full bg-islamic-green/10 hover:bg-islamic-green/20"
          >
            <ArrowLeft className="w-6 h-6 text-islamic-green" />
          </motion.button>
          <div>
            <h1
              className="text-xl font-bold text-islamic-green"
              style={{ fontFamily: "'Fredoka One', sans-serif" }}
            >
              Level {level.id}
            </h1>
            <p className="text-sm text-gray-500">{act?.name || 'Story'}</p>
          </div>
        </div>
      </motion.header>

      {/* Main content */}
      <main className="flex-1 flex flex-col max-w-lg mx-auto w-full px-4 py-6">
        {/* Level title card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6"
        >
          {/* Act banner */}
          {act && (
            <div className={`bg-gradient-to-r ${act.color} px-4 py-2`}>
              <p className="text-white text-sm font-semibold uppercase tracking-wide">
                Act {act.id}: {act.name}
              </p>
            </div>
          )}

          {/* Level info */}
          <div className="p-5">
            <h2
              className="text-2xl font-bold text-islamic-green mb-1"
              style={{ fontFamily: "'Fredoka One', sans-serif" }}
            >
              {level.title}
            </h2>
            {level.arabicTitle && (
              <p className="text-lg text-islamic-green/70 mb-3" dir="rtl">
                {level.arabicTitle}
              </p>
            )}

            {/* Game count */}
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Gamepad2 className="w-4 h-4" />
              <span>
                {level.games.length} game{level.games.length > 1 ? 's' : ''} to play
              </span>
              {completedGames.length > 0 && (
                <span className="text-islamic-green">
                  ({completedGames.length} completed)
                </span>
              )}
            </div>
          </div>
        </motion.div>

        {/* Story panels or Games list */}
        <AnimatePresence mode="wait">
          {!showGames ? (
            <motion.div
              key="story"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col justify-center"
            >
              {/* Story panels */}
              <div className="space-y-4 mb-6">
                {storyPanels.map((text, index) => (
                  <StoryPanel
                    key={index}
                    text={text}
                    isActive={index === currentPanel}
                    onTap={index === currentPanel ? handlePanelTap : undefined}
                  />
                ))}
              </div>

              {/* Progress dots */}
              <div className="flex justify-center gap-2">
                {storyPanels.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index <= currentPanel ? 'bg-islamic-green' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="games"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1"
            >
              {/* Games list */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-islamic-green mb-3">
                  Games in this level:
                </h3>
                <div className="space-y-2">
                  {level.games.map((game, index) => (
                    <GamePreviewCard
                      key={game.id}
                      game={game}
                      index={index}
                      isCompleted={completedGames.includes(game.id)}
                    />
                  ))}
                </div>
              </div>

              {/* Start button */}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleStartLevel}
                className={`
                  w-full py-4 rounded-2xl font-bold text-xl text-white
                  flex items-center justify-center gap-3 shadow-lg
                  ${allGamesComplete
                    ? 'bg-islamic-gold hover:bg-amber-600'
                    : 'bg-islamic-green hover:bg-islamic-green-dark'
                  }
                `}
                style={{ fontFamily: "'Fredoka One', sans-serif" }}
              >
                <Play className="w-6 h-6" />
                {allGamesComplete ? 'Play Again' : completedGames.length > 0 ? 'Continue' : 'Start Level'}
              </motion.button>

              {/* Back to story link */}
              <button
                onClick={() => {
                  setShowGames(false);
                  setCurrentPanel(0);
                }}
                className="w-full mt-3 text-sm text-gray-500 hover:text-islamic-green"
              >
                ← Read story again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom border */}
      <div className="h-2 bg-gradient-to-r from-islamic-green via-islamic-gold to-islamic-green" />
    </div>
  );
}

export default LevelIntroScreen;
