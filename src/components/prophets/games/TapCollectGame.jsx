import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Sparkles, RotateCcw, Clock, Target } from 'lucide-react';

/**
 * TapCollectGame Component
 * A falling items game where players tap to collect correct items
 */

// Item emoji mapping (fallback when no image)
const itemEmojis = {
  // Building supplies
  'plank': '🪵',
  'wood-plank': '🪵',
  'nail': '🔩',
  'nails': '🔩',
  'rope': '🪢',
  'rope-coil': '🪢',
  'tar': '🪣',
  'tar-bucket': '🪣',
  'tool': '🔨',
  'hammer': '🔨',
  'rock': '🪨',
  'leaf': '🍃',
  'pot': '🏺',
  'broken-pot': '🏺',
  // Animals
  'elephant': '🐘',
  'rabbit': '🐰',
  'bird': '🐦',
  'deer': '🦌',
  'turtle': '🐢',
  'cat': '🐱',
  'lion': '🦁',
  'camel': '🐪',
  'default': '⭐',
};

// Timer display
function TimerDisplay({ timeRemaining, totalTime }) {
  const percentage = (timeRemaining / totalTime) * 100;
  const isLow = timeRemaining <= 10;

  return (
    <div className="flex items-center gap-2">
      <Clock className={`w-5 h-5 ${isLow ? 'text-red-500' : 'text-islamic-green'}`} />
      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden min-w-[60px]">
        <motion.div
          className={`h-full rounded-full ${isLow ? 'bg-red-500' : 'bg-islamic-green'}`}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <motion.span
        className={`font-bold text-sm min-w-[30px] ${isLow ? 'text-red-500' : 'text-gray-700'}`}
        animate={isLow ? { scale: [1, 1.1, 1] } : {}}
        transition={{ repeat: Infinity, duration: 0.5 }}
      >
        {timeRemaining}s
      </motion.span>
    </div>
  );
}

// Progress display
function ProgressDisplay({ collected, target }) {
  const progress = Math.min((collected / target) * 100, 100);

  return (
    <div className="flex items-center gap-2">
      <Target className="w-5 h-5 text-islamic-green" />
      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden min-w-[60px]">
        <motion.div
          className="h-full bg-gradient-to-r from-islamic-green to-emerald-400 rounded-full"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
      <span className="font-bold text-sm text-islamic-green min-w-[50px]">
        {collected}/{target}
      </span>
    </div>
  );
}

// Falling item component
function FallingItem({ item, onTap, gameSpeed }) {
  const [position, setPosition] = useState({ x: item.startX, y: -10 });
  const itemRef = useRef(null);

  useEffect(() => {
    const speed = (item.speed || 1) * gameSpeed;
    const interval = setInterval(() => {
      setPosition((prev) => {
        const newY = prev.y + speed;
        if (newY > 100) {
          // Item reached bottom
          if (item.onMiss) item.onMiss();
          return prev; // Will be removed by parent
        }
        return { ...prev, y: newY };
      });
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, [item.speed, gameSpeed, item]);

  const handleTap = (e) => {
    e.stopPropagation();
    onTap(item);
  };

  const emoji = itemEmojis[item.image] || itemEmojis[item.type] || itemEmojis.default;
  const isCorrect = item.isCorrect !== false;

  return (
    <motion.div
      ref={itemRef}
      className={`
        absolute cursor-pointer select-none
        ${isCorrect ? 'hover:scale-110' : ''}
      `}
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: 'translate(-50%, -50%)',
      }}
      initial={{ scale: 0, rotate: 0 }}
      animate={{ scale: 1, rotate: position.y * 2 }}
      onClick={handleTap}
      onTouchStart={handleTap}
      whileTap={{ scale: 0.8 }}
    >
      <div
        className={`
          w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center
          shadow-lg border-2
          ${isCorrect
            ? 'bg-gradient-to-br from-green-100 to-green-200 border-green-300'
            : 'bg-gradient-to-br from-red-100 to-red-200 border-red-300'
          }
        `}
      >
        <span className="text-2xl md:text-3xl">{emoji}</span>
      </div>
    </motion.div>
  );
}

// Tap feedback animation
function TapFeedback({ feedback }) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 1 }}
      animate={{ scale: [0, 1.5, 0], opacity: [1, 1, 0] }}
      transition={{ duration: 0.6 }}
      className="fixed pointer-events-none z-50"
      style={{
        left: feedback.x,
        top: feedback.y,
        transform: 'translate(-50%, -50%)',
      }}
    >
      <div
        className={`
          text-2xl font-bold
          ${feedback.isCorrect ? 'text-green-500' : 'text-red-500'}
        `}
      >
        {feedback.isCorrect ? `+${feedback.points}` : `-${feedback.penalty}`}
      </div>
    </motion.div>
  );
}

// Celebration overlay
function CelebrationOverlay({ collected, target, timeRemaining, totalTime, onComplete }) {
  // Calculate stars based on efficiency
  const calculateStars = () => {
    const timeRatio = timeRemaining / totalTime;
    const collectionRatio = collected / target;
    
    if (collectionRatio >= 1 && timeRatio >= 0.4) return 3; // Fast and complete
    if (collectionRatio >= 1) return 2; // Complete
    if (collectionRatio >= 0.7) return 1; // Partial
    return 1;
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
          {collected >= target ? 'Mission Complete!' : 'Time\'s Up!'}
        </h2>

        <p className="text-gray-600 mb-2">
          You collected {collected} of {target} items!
        </p>

        {timeRemaining > 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-sm text-islamic-green mb-4"
          >
            Time remaining: {timeRemaining}s
          </motion.p>
        )}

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

// Main TapCollectGame component
function TapCollectGame({ config, onComplete }) {
  const timeLimit = config?.timeLimit || 60;
  const targetCount = config?.targetCount || 20;
  const spawnInterval = config?.spawnInterval || 1000;
  const correctItems = config?.correctItems || config?.items?.filter(i => i.isCorrect !== false) || [];
  const incorrectItems = config?.incorrectItems || config?.items?.filter(i => i.isCorrect === false) || [];
  const speedIncrease = config?.speedIncrease || { every: 15, by: 0.1 };

  // State
  const [timeRemaining, setTimeRemaining] = useState(timeLimit);
  const [collected, setCollected] = useState(0);
  const [score, setScore] = useState(0);
  const [fallingItems, setFallingItems] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [isComplete, setIsComplete] = useState(false);
  const [gameSpeed, setGameSpeed] = useState(1);
  const nextItemId = useRef(0);
  const spawnTimer = useRef(null);

  // Timer countdown
  useEffect(() => {
    if (isComplete) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          setIsComplete(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isComplete]);

  // Check for completion
  useEffect(() => {
    if (collected >= targetCount) {
      setIsComplete(true);
    }
  }, [collected, targetCount]);

  // Speed increase over time
  useEffect(() => {
    if (isComplete) return;

    const interval = setInterval(() => {
      setGameSpeed((prev) => prev + speedIncrease.by);
    }, speedIncrease.every * 1000);

    return () => clearInterval(interval);
  }, [isComplete, speedIncrease]);

  // Spawn items
  useEffect(() => {
    if (isComplete) return;

    const spawnItem = () => {
      const allItems = [...correctItems, ...incorrectItems];
      if (allItems.length === 0) return;

      // Weighted random selection (more correct items)
      const isCorrectItem = Math.random() < 0.7;
      const itemPool = isCorrectItem && correctItems.length > 0 ? correctItems : incorrectItems;
      const template = itemPool[Math.floor(Math.random() * itemPool.length)];

      const newItem = {
        id: nextItemId.current++,
        ...template,
        isCorrect: isCorrectItem && correctItems.includes(template),
        startX: 10 + Math.random() * 80, // Random X position
        speed: (template.speed || 1) * 0.5,
        onMiss: () => {
          // Remove item when it reaches bottom
          setFallingItems((prev) => prev.filter((item) => item.id !== newItem.id));
        },
      };

      setFallingItems((prev) => [...prev, newItem]);
    };

    spawnTimer.current = setInterval(spawnItem, spawnInterval);

    return () => {
      if (spawnTimer.current) clearInterval(spawnTimer.current);
    };
  }, [isComplete, correctItems, incorrectItems, spawnInterval]);

  // Handle item tap
  const handleItemTap = useCallback((item) => {
    // Remove item
    setFallingItems((prev) => prev.filter((i) => i.id !== item.id));

    // Calculate feedback position (where user tapped)
    const feedbackPos = {
      x: window.innerWidth * (item.startX / 100),
      y: window.innerHeight * 0.4, // Approximate middle of game area
    };

    if (item.isCorrect) {
      // Correct item
      const points = item.points || 1;
      setCollected((prev) => prev + points);
      setScore((prev) => prev + points);

      setFeedback({
        id: Date.now(),
        x: feedbackPos.x,
        y: feedbackPos.y,
        isCorrect: true,
        points,
      });
    } else {
      // Wrong item
      const penalty = item.penalty || 1;
      setScore((prev) => Math.max(0, prev - penalty));

      setFeedback({
        id: Date.now(),
        x: feedbackPos.x,
        y: feedbackPos.y,
        isCorrect: false,
        penalty,
      });
    }

    // Clear feedback after animation
    setTimeout(() => setFeedback(null), 600);
  }, []);

  // Handle reset
  const handleReset = () => {
    setTimeRemaining(timeLimit);
    setCollected(0);
    setScore(0);
    setFallingItems([]);
    setFeedback(null);
    setIsComplete(false);
    setGameSpeed(1);
    nextItemId.current = 0;
  };

  return (
    <div className="flex-1 flex flex-col p-4 relative">
      {/* Stats */}
      <div className="mb-3 space-y-2">
        <div className="flex items-center justify-between gap-4">
          <TimerDisplay timeRemaining={timeRemaining} totalTime={timeLimit} />
          <div className="bg-islamic-gold/20 px-3 py-1.5 rounded-full">
            <span className="text-sm font-bold text-islamic-gold">
              Score: {score}
            </span>
          </div>
        </div>
        <ProgressDisplay collected={collected} target={targetCount} />
      </div>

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

      {/* Game area */}
      <div className="flex-1 relative rounded-2xl overflow-hidden bg-gradient-to-b from-sky-100 to-amber-50 border-2 border-amber-200">
        {/* Falling items */}
        <AnimatePresence>
          {fallingItems.map((item) => (
            <FallingItem
              key={item.id}
              item={item}
              onTap={handleItemTap}
              gameSpeed={gameSpeed}
            />
          ))}
        </AnimatePresence>

        {/* Speed indicator */}
        {gameSpeed > 1.5 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute top-2 right-2 bg-amber-500 text-white text-xs px-2 py-1 rounded-full font-bold"
          >
            Speed: {gameSpeed.toFixed(1)}x
          </motion.div>
        )}

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: fallingItems.length > 0 ? 0 : 1 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="text-center text-gray-400">
            <Target className="w-12 h-12 mx-auto mb-2" />
            <p className="text-sm">Tap items to collect them!</p>
          </div>
        </motion.div>
      </div>

      {/* Tap feedback */}
      <AnimatePresence>
        {feedback && <TapFeedback key={feedback.id} feedback={feedback} />}
      </AnimatePresence>

      {/* Completion overlay */}
      <AnimatePresence>
        {isComplete && (
          <CelebrationOverlay
            collected={collected}
            target={targetCount}
            timeRemaining={timeRemaining}
            totalTime={timeLimit}
            onComplete={onComplete}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default TapCollectGame;
