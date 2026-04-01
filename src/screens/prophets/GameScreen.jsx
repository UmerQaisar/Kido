import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Construction } from 'lucide-react';
import { getLevel, getGame } from '../../data/prophets';
import { useProphetsStore } from '../../store/prophetsStore';
import MiniGameContainer from '../../components/prophets/MiniGameContainer';
import { QuizGame, StoryChoiceGame, SequenceGame, MemoryGame, HiddenObjectGame, SortingGame, TapCollectGame, RunnerGame } from '../../components/prophets/games';

/**
 * GameScreen
 * Wrapper that loads the appropriate mini-game component based on game type
 * Routes to: /prophet/:prophetId/level/:levelId/game/:gameId
 */

// Placeholder component for games not yet implemented
function GameNotImplemented({ gameType, title }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring' }}
        className="w-24 h-24 rounded-full bg-islamic-gold/20 flex items-center justify-center mb-4"
      >
        <Construction className="w-12 h-12 text-islamic-gold" />
      </motion.div>

      <h2
        className="text-xl font-bold text-islamic-green mb-2"
        style={{ fontFamily: "'Fredoka One', sans-serif" }}
      >
        Coming Soon!
      </h2>

      <p className="text-gray-600 mb-4">
        The <strong className="text-islamic-green">{gameType}</strong> game type is being built.
      </p>

      <p className="text-sm text-gray-500">
        Game: {title}
      </p>
    </div>
  );
}

// Game component loader - maps game types to components
function loadGameComponent(gameType) {
  // This will be expanded as we implement each game type
  const gameComponents = {
    quiz: QuizGame,
    choice: StoryChoiceGame,
    sequence: SequenceGame,
    memory: MemoryGame,
    hidden: HiddenObjectGame,
    sort: SortingGame,
    action: TapCollectGame,
    // build: BuilderGame,
    // puzzle: BuilderGame,
    runner: RunnerGame,
    // Future implementations:
    // maze: MazeGame,
    // color: ColoringGame,
  };

  return gameComponents[gameType] || null;
}

function GameScreen() {
  const navigate = useNavigate();
  const { prophetId, levelId, gameId } = useParams();
  const levelIdNum = parseInt(levelId);
  const gameIdNum = parseInt(gameId);

  const {
    completeGame,
    setCurrentGame,
  } = useProphetsStore();

  const level = getLevel(prophetId, levelIdNum);
  const game = getGame(prophetId, levelIdNum, gameIdNum);

  // Set current game on mount
  useEffect(() => {
    if (level && game) {
      const gameIndex = level.games.findIndex((g) => g.id === gameIdNum);
      setCurrentGame(prophetId, levelIdNum, gameIndex);
    }
  }, [prophetId, levelIdNum, gameIdNum, level, game, setCurrentGame]);

  // Handle invalid game/level
  if (!level || !game) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white flex flex-col">
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md shadow-sm">
          <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-4">
            <button
              onClick={() => navigate(`/prophet/${prophetId}/level/${levelId}/intro`)}
              className="p-2 rounded-full bg-islamic-green/10"
            >
              <ArrowLeft className="w-6 h-6 text-islamic-green" />
            </button>
            <h1 className="text-xl font-bold text-islamic-green">Game not found</h1>
          </div>
        </header>

        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center">
            <p className="text-gray-600 mb-4">This game could not be found.</p>
            <button
              onClick={() => navigate(`/prophet/${prophetId}/level/${levelId}/intro`)}
              className="text-islamic-green underline"
            >
              Back to Level
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Get game component
  const GameComponent = loadGameComponent(game.type);
  const totalGames = level.games.length;
  const gameNumber = level.games.findIndex((g) => g.id === gameIdNum) + 1;

  // Handle game completion
  const handleGameComplete = (stars = 3) => {
    // Save progress
    completeGame(prophetId, levelIdNum, gameIdNum, stars);

    // Check if there's a next game
    const currentIndex = level.games.findIndex((g) => g.id === gameIdNum);
    const nextGame = level.games[currentIndex + 1];

    if (nextGame) {
      // Go to next game
      navigate(`/prophet/${prophetId}/level/${levelId}/game/${nextGame.id}`);
    } else {
      // Level complete - go to completion screen
      navigate(`/prophet/${prophetId}/level/${levelId}/complete`);
    }
  };

  // For placeholder: simulate completion after tap
  const handlePlaceholderComplete = () => {
    handleGameComplete(3);
  };

  // Games that have their own completion UI don't need MiniGameContainer's overlay
  const hasOwnCompletionUI = ['quiz', 'choice', 'sequence', 'memory', 'hidden', 'sort', 'action', 'build', 'puzzle', 'runner'].includes(game.type);

  return (
    <MiniGameContainer
      key={`${prophetId}-${levelId}-${gameId}`}
      title={game.title}
      instructions={game.description}
      lesson={game.lesson}
      gameNumber={gameNumber}
      totalGames={totalGames}
      prophetId={prophetId}
      levelId={levelId}
      onComplete={handleGameComplete}
      showCompletionOverlay={!hasOwnCompletionUI}
    >
      {GameComponent ? (
        game.type === 'quiz' ? (
          <QuizGame
            questions={game.gameConfig.questions}
            onComplete={handleGameComplete}
            title={game.title}
            passingScore={game.gameConfig.passingScore}
          />
        ) : game.type === 'choice' ? (
          <StoryChoiceGame
            config={game.gameConfig}
            onComplete={handleGameComplete}
            lesson={game.lesson}
          />
        ) : game.type === 'sequence' ? (
          <SequenceGame
            config={game.gameConfig}
            onComplete={handleGameComplete}
          />
        ) : game.type === 'memory' ? (
          <MemoryGame
            config={game.gameConfig}
            onComplete={handleGameComplete}
          />
        ) : game.type === 'hidden' ? (
          <HiddenObjectGame
            config={game.gameConfig}
            onComplete={handleGameComplete}
          />
        ) : game.type === 'sort' ? (
          <SortingGame
            config={game.gameConfig}
            onComplete={handleGameComplete}
          />
        ) : game.type === 'action' ? (
          <TapCollectGame
            config={game.gameConfig}
            onComplete={handleGameComplete}
          />
        ) : game.type === 'runner' ? (
          <RunnerGame
            config={game.gameConfig}
            onComplete={handleGameComplete}
          />
        ) : (
          <GameComponent
            config={game.gameConfig}
            onComplete={handleGameComplete}
          />
        )
      ) : (
        // Placeholder for unimplemented games
        <div className="flex-1 flex flex-col">
          <GameNotImplemented gameType={game.type} title={game.title} />

          {/* Temporary: Skip button for testing flow */}
          <div className="p-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handlePlaceholderComplete}
              className="w-full py-4 bg-islamic-green text-white rounded-xl font-bold"
            >
              Skip (for testing)
            </motion.button>
          </div>
        </div>
      )}
    </MiniGameContainer>
  );
}

export default GameScreen;
