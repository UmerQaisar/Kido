import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Sparkles, RotateCcw, Ship } from 'lucide-react';

/**
 * MemoryGame Component
 * A card matching game where players find pairs of animals
 */

// Animal emoji mapping (fallback when no image)
const animalEmojis = {
  lion: '🦁',
  elephant: '🐘',
  camel: '🐪',
  dove: '🕊️',
  horse: '🐴',
  whale: '🐋',
  eagle: '🦅',
  deer: '🦌',
  rabbit: '🐰',
  turtle: '🐢',
  monkey: '🐵',
  bear: '🐻',
  fish: '🐟',
  owl: '🦉',
  snake: '🐍',
  cat: '🐱',
  default: '🐾',
};

// Shuffle array helper
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Card component
function Card({ card, isFlipped, isMatched, onClick, disabled }) {
  const emoji = animalEmojis[card.image] || animalEmojis[card.id] || animalEmojis.default;

  return (
    <motion.div
      className="aspect-square perspective-1000"
      whileHover={!disabled && !isFlipped ? { scale: 1.05 } : {}}
      whileTap={!disabled && !isFlipped ? { scale: 0.95 } : {}}
    >
      <motion.div
        className={`
          relative w-full h-full cursor-pointer
          ${disabled && !isFlipped ? 'pointer-events-none' : ''}
        `}
        onClick={() => !disabled && !isFlipped && onClick()}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Card back */}
        <div
          className={`
            absolute inset-0 rounded-xl flex items-center justify-center
            bg-gradient-to-br from-islamic-green to-emerald-600
            shadow-lg border-2 border-islamic-green/30
            backface-hidden
          `}
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="text-4xl md:text-5xl opacity-30">🐾</div>
          <div className="absolute inset-2 border-2 border-white/20 rounded-lg" />
        </div>

        {/* Card front */}
        <div
          className={`
            absolute inset-0 rounded-xl flex flex-col items-center justify-center
            bg-gradient-to-br from-white to-amber-50
            shadow-lg border-2
            ${isMatched
              ? 'border-green-400 ring-2 ring-green-300 ring-opacity-50'
              : 'border-amber-200'
            }
          `}
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <motion.span
            className="text-4xl md:text-5xl"
            initial={{ scale: 0 }}
            animate={{ scale: isFlipped ? 1 : 0 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            {emoji}
          </motion.span>
          <motion.p
            className="text-xs md:text-sm font-medium text-gray-600 mt-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: isFlipped ? 1 : 0 }}
            transition={{ delay: 0.3 }}
          >
            {card.name}
          </motion.p>

          {/* Match glow effect */}
          {isMatched && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 rounded-xl bg-green-400/20"
            />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// Boarding animation overlay
function BoardingAnimation({ animal, onComplete }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 1500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const emoji = animalEmojis[animal.image] || animalEmojis[animal.id] || animalEmojis.default;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 pointer-events-none"
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -100, opacity: 0 }}
        className="bg-white rounded-2xl p-6 shadow-2xl text-center"
      >
        <motion.div
          animate={{
            x: [0, 50, 100],
            y: [0, -20, 0],
          }}
          transition={{ duration: 1, ease: 'easeInOut' }}
          className="text-5xl mb-2"
        >
          {emoji}{emoji}
        </motion.div>
        <p className="text-islamic-green font-bold flex items-center justify-center gap-2">
          <Ship className="w-5 h-5" />
          Boarding the Ark!
        </p>
      </motion.div>
    </motion.div>
  );
}

// Stats display
function StatsDisplay({ moves, matchedPairs, totalPairs, maxMoves }) {
  const progress = (matchedPairs / totalPairs) * 100;

  return (
    <div className="mb-4 space-y-2">
      {/* Progress bar */}
      <div className="flex justify-between text-sm text-gray-500 mb-1">
        <span>{matchedPairs} of {totalPairs} pairs found</span>
        <span>{moves} moves</span>
      </div>
      <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
          className="h-full bg-gradient-to-r from-islamic-green to-emerald-400 rounded-full"
        />
      </div>

      {/* Move efficiency hint */}
      {maxMoves && moves > 0 && (
        <p className={`text-xs text-center ${moves > maxMoves * 0.7 ? 'text-amber-500' : 'text-gray-400'}`}>
          {moves <= totalPairs * 1.5
            ? '⭐ Great memory!'
            : moves <= maxMoves * 0.7
              ? 'Keep going!'
              : 'Take your time to remember!'}
        </p>
      )}
    </div>
  );
}

// Celebration overlay
function CelebrationOverlay({ moves, totalPairs, maxMoves, onComplete }) {
  // Calculate stars based on move efficiency
  const perfectMoves = totalPairs; // Best case: match each pair first try
  const calculateStars = () => {
    const efficiency = perfectMoves / moves;
    if (efficiency >= 0.7) return 3; // Very efficient
    if (efficiency >= 0.4) return 2; // Good
    return 1; // Completed
  };

  const stars = calculateStars();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-20 rounded-2xl"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', delay: 0.2 }}
        className="bg-white rounded-3xl p-6 m-4 max-w-sm w-full text-center shadow-2xl"
      >
        {/* Sparkle icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', delay: 0.3 }}
          className="w-16 h-16 mx-auto mb-4 bg-islamic-gold/20 rounded-full flex items-center justify-center"
        >
          <Sparkles className="w-8 h-8 text-islamic-gold" />
        </motion.div>

        <h2
          className="text-2xl font-bold text-islamic-green mb-2"
          style={{ fontFamily: "'Fredoka One', sans-serif" }}
        >
          All Pairs Found!
        </h2>

        <p className="text-gray-600 mb-2">
          You matched all {totalPairs} pairs in {moves} moves!
        </p>

        {/* Ark message */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-islamic-green/10 rounded-xl p-3 mb-4"
        >
          <p className="text-sm text-islamic-green flex items-center justify-center gap-2">
            <Ship className="w-4 h-4" />
            All animals have boarded the Ark!
          </p>
        </motion.div>

        {/* Stars */}
        <div className="flex justify-center gap-2 mb-4">
          {[1, 2, 3].map((star, index) => (
            <motion.div
              key={star}
              initial={{ scale: 0, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.15, type: 'spring' }}
            >
              <Star
                className={`w-10 h-10 ${
                  star <= stars
                    ? 'text-islamic-gold fill-islamic-gold'
                    : 'text-gray-300 fill-gray-200'
                }`}
              />
            </motion.div>
          ))}
        </div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onComplete(stars)}
          className="w-full py-3 bg-islamic-green text-white rounded-xl font-bold text-lg"
          style={{ fontFamily: "'Fredoka One', sans-serif" }}
        >
          Continue
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

// Main MemoryGame component
function MemoryGame({ config, onComplete }) {
  const pairs = config?.pairs || [];
  const gridSize = config?.gridSize || { rows: 4, cols: 4 };
  const showBoardingAnimation = config?.showBoardingAnimation ?? true;
  const maxMoves = config?.maxMoves || 30;

  // Create cards array (each pair appears twice)
  const cards = useMemo(() => {
    const allCards = pairs.flatMap(pair => [
      { ...pair, uniqueId: `${pair.id}-1` },
      { ...pair, uniqueId: `${pair.id}-2` },
    ]);
    return shuffleArray(allCards);
  }, [pairs]);

  // State
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [moves, setMoves] = useState(0);
  const [isChecking, setIsChecking] = useState(false);
  const [boardingAnimal, setBoardingAnimal] = useState(null);
  const [isComplete, setIsComplete] = useState(false);

  // Check for match when two cards are flipped
  useEffect(() => {
    if (flippedCards.length === 2) {
      setIsChecking(true);
      setMoves(prev => prev + 1);

      const [first, second] = flippedCards;
      const firstCard = cards.find(c => c.uniqueId === first);
      const secondCard = cards.find(c => c.uniqueId === second);

      if (firstCard.id === secondCard.id) {
        // Match found!
        setTimeout(() => {
          setMatchedPairs(prev => [...prev, firstCard.id]);
          setFlippedCards([]);
          setIsChecking(false);

          // Show boarding animation
          if (showBoardingAnimation) {
            setBoardingAnimal(firstCard);
          }

          // Check if game complete
          if (matchedPairs.length + 1 === pairs.length) {
            setTimeout(() => setIsComplete(true), showBoardingAnimation ? 1600 : 500);
          }
        }, 500);
      } else {
        // No match - flip back
        setTimeout(() => {
          setFlippedCards([]);
          setIsChecking(false);
        }, 1000);
      }
    }
  }, [flippedCards, cards, matchedPairs.length, pairs.length, showBoardingAnimation]);

  // Handle card click
  const handleCardClick = useCallback((uniqueId) => {
    if (isChecking) return;
    if (flippedCards.includes(uniqueId)) return;
    if (flippedCards.length >= 2) return;

    const card = cards.find(c => c.uniqueId === uniqueId);
    if (matchedPairs.includes(card.id)) return;

    setFlippedCards(prev => [...prev, uniqueId]);
  }, [isChecking, flippedCards, cards, matchedPairs]);

  // Handle reset
  const handleReset = () => {
    setFlippedCards([]);
    setMatchedPairs([]);
    setMoves(0);
    setIsChecking(false);
    setBoardingAnimal(null);
    setIsComplete(false);
  };

  // Handle boarding animation complete
  const handleBoardingComplete = () => {
    setBoardingAnimal(null);
  };

  // Determine grid columns based on grid size
  const gridCols = gridSize.cols || 4;
  const gridClass = gridCols === 4
    ? 'grid-cols-4'
    : gridCols === 3
      ? 'grid-cols-3'
      : 'grid-cols-4';

  return (
    <div className="flex-1 flex flex-col p-4 relative">
      {/* Stats */}
      <StatsDisplay
        moves={moves}
        matchedPairs={matchedPairs.length}
        totalPairs={pairs.length}
        maxMoves={maxMoves}
      />

      {/* Reset button */}
      <div className="flex justify-end mb-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleReset}
          className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-600"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </motion.button>
      </div>

      {/* Card grid */}
      <div className={`grid ${gridClass} gap-2 md:gap-3 max-w-md mx-auto w-full`}>
        {cards.map((card) => (
          <Card
            key={card.uniqueId}
            card={card}
            isFlipped={flippedCards.includes(card.uniqueId) || matchedPairs.includes(card.id)}
            isMatched={matchedPairs.includes(card.id)}
            onClick={() => handleCardClick(card.uniqueId)}
            disabled={isChecking}
          />
        ))}
      </div>

      {/* Hint text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center text-gray-400 text-sm mt-4"
      >
        Tap cards to find matching pairs!
      </motion.p>

      {/* Boarding animation */}
      <AnimatePresence>
        {boardingAnimal && (
          <BoardingAnimation
            animal={boardingAnimal}
            onComplete={handleBoardingComplete}
          />
        )}
      </AnimatePresence>

      {/* Completion overlay */}
      <AnimatePresence>
        {isComplete && (
          <CelebrationOverlay
            moves={moves}
            totalPairs={pairs.length}
            maxMoves={maxMoves}
            onComplete={onComplete}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default MemoryGame;
