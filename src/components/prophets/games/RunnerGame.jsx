import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Sparkles, RotateCcw, Heart, Flag } from 'lucide-react';
import runningCharacterGif from '../../../assets/game_images/running_character.gif';

/**
 * RunnerGame Component
 * An endless runner game where players jump and duck to avoid obstacles
 */

// Emoji mapping for sprites
const spriteEmojis = {
  // Character
  believer: '🏃',
  // Obstacles
  rock: '🪨',
  puddle: '💧',
  fence: '🚧',
  branch: '🌿',
  debris: '🪵',
  // Collectibles
  supply: '📦',
};

// Health display
function HealthDisplay({ health, maxHealth }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: maxHealth }).map((_, i) => (
        <Heart
          key={i}
          className={`w-6 h-6 ${i < health
            ? 'text-red-500 fill-red-500'
            : 'text-gray-300 fill-gray-200'
            }`}
        />
      ))}
    </div>
  );
}

// Distance progress bar
function DistanceProgress({ current, target }) {
  const progress = Math.min((current / target) * 100, 100);

  return (
    <div className="flex items-center gap-2">
      <Flag className="w-5 h-5 text-islamic-green" />
      <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden min-w-[100px]">
        <motion.div
          className="h-full bg-gradient-to-r from-islamic-green to-emerald-400 rounded-full"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
      <span className="text-sm font-bold text-islamic-green min-w-[60px]">
        {Math.floor(current)}m
      </span>
    </div>
  );
}

// Character component
function Character({ isJumping, isDucking, sprite, isBoardingShip }) {
  // Try to load custom image, fallback to emoji
  const hasCustomImage = sprite === 'believer';
  const emoji = spriteEmojis[sprite] || '🏃';

  return (
    <motion.div
      className="absolute bottom-0"
      animate={{
        left: isBoardingShip ? '90%' : '20%', // Move to right when boarding
        y: isJumping ? -120 : isDucking ? 20 : 0,
        scaleY: isDucking ? 0.6 : 1,
        scale: isBoardingShip ? 0.7 : 1, // Shrink slightly as moving away
      }}
      transition={{
        left: { duration: 2, ease: 'easeInOut' },
        y: { type: 'spring', stiffness: 500, damping: 30 },
        scale: { duration: 2, ease: 'easeInOut' }
      }}
    >
      {hasCustomImage ? (
        <img
          src={runningCharacterGif}
          alt="Running character"
          className="w-20 h-20 object-contain"
          style={{ imageRendering: 'auto' }}
        />
      ) : (
        <span className="text-5xl">{emoji}</span>
      )}
    </motion.div>
  );
}

// Obstacle component
function Obstacle({ obstacle, position, onCollision, isJumping, isDucking }) {
  const emoji = spriteEmojis[obstacle.type] || '🪨';
  const isHigh = obstacle.action === 'duck';
  const hasCheckedRef = useRef(false);

  useEffect(() => {
    // Check if obstacle is at character position (only once)
    if (position > 15 && position < 25 && !hasCheckedRef.current) {
      hasCheckedRef.current = true;
      onCollision(obstacle, isJumping, isDucking);
    }
  }, [position, obstacle, onCollision, isJumping, isDucking]);

  return (
    <motion.div
      className="absolute text-4xl"
      style={{
        left: `${position}%`,
        bottom: isHigh ? '80px' : '0px',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {emoji}
    </motion.div>
  );
}

// Collectible component
function Collectible({ collectible, position, height, onCollect, isJumping, isDucking }) {
  const emoji = collectible.type === 'believer' ? '🧑' : spriteEmojis[collectible.type] || '⭐';
  const hasCollectedRef = useRef(false);

  useEffect(() => {
    // Check if collectible is at character position (only once)
    if (position > 15 && position < 25 && !hasCollectedRef.current) {
      hasCollectedRef.current = true;

      // Check if character is at the right height to collect
      let canCollect = false;

      if (height === 'ground') {
        // Ground level - can collect when not jumping
        canCollect = !isJumping;
      } else if (height === 'mid') {
        // Mid level - can collect when standing normally (not jumping or ducking)
        canCollect = !isJumping && !isDucking;
      } else if (height === 'high') {
        // High level - must jump to collect
        canCollect = isJumping;
      }

      if (canCollect) {
        onCollect(collectible);
      }
    }
  }, [position, collectible, onCollect, height, isJumping, isDucking]);

  // Determine bottom position based on height
  const bottomPosition = height === 'ground' ? '10px' : height === 'high' ? '100px' : '50px';

  return (
    <motion.div
      className="absolute text-3xl"
      style={{
        left: `${position}%`,
        bottom: bottomPosition,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0 }}
    >
      {emoji}
    </motion.div>
  );
}

// Background layer for parallax
function BackgroundLayer({ speed, emoji, count = 5 }) {
  return (
    <motion.div
      className="absolute inset-0 flex items-end gap-20 text-4xl opacity-20 pointer-events-none"
      animate={{ x: [0, -200] }}
      transition={{
        duration: 20 / speed,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      {Array.from({ length: count * 2 }).map((_, i) => (
        <span key={i}>{emoji}</span>
      ))}
    </motion.div>
  );
}

// Floating message component
function FloatingMessage({ message }) {
  const messages = {
    hit: { text: 'Ouch! 💥', color: 'text-red-500', bg: 'bg-red-100', border: 'border-red-300' },
    collect: { text: 'Great! +1 ✨', color: 'text-green-600', bg: 'bg-green-100', border: 'border-green-300' },
    miss: { text: 'Missed! 😅', color: 'text-amber-600', bg: 'bg-amber-100', border: 'border-amber-300' },
    jump: { text: 'Nice Jump! 🎯', color: 'text-blue-600', bg: 'bg-blue-100', border: 'border-blue-300' },
    duck: { text: 'Good Duck! 👍', color: 'text-purple-600', bg: 'bg-purple-100', border: 'border-purple-300' },
  };

  const style = messages[message.type] || messages.hit;

  return (
    <motion.div
      initial={{ opacity: 0, y: 0, scale: 0.5 }}
      animate={{ opacity: [0, 1, 1, 0], y: -80, scale: [0.5, 1.2, 1, 0.8] }}
      transition={{ duration: 1.5, times: [0, 0.2, 0.8, 1] }}
      className={`absolute pointer-events-none z-40 ${style.bg} ${style.border} border-2 rounded-full px-4 py-2 shadow-lg`}
      style={{
        left: `${message.x}%`,
        top: `${message.y}%`,
      }}
    >
      <span className={`font-bold text-sm ${style.color}`}>
        {style.text}
      </span>
    </motion.div>
  );
}

// Game over overlay
function GameOverOverlay({ distance, target, collected, onRetry }) {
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
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.3 }}
          className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center"
        >
          <Heart className="w-8 h-8 text-red-500" />
        </motion.div>

        <h2
          className="text-2xl font-bold text-red-500 mb-2"
          style={{ fontFamily: "'Fredoka One', sans-serif" }}
        >
          Out of Hearts!
        </h2>

        <p className="text-gray-600 mb-2">
          You ran {Math.floor(distance)}m of {target}m
        </p>

        <p className="text-sm text-gray-500 mb-4">
          Collected: {collected} believers
        </p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onRetry}
          className="w-full py-3 bg-islamic-green text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2"
          style={{ fontFamily: "'Fredoka One', sans-serif" }}
        >
          <RotateCcw className="w-5 h-5" />
          Try Again
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

// Victory overlay
function VictoryOverlay({ collected, health, maxHealth, onComplete }) {
  // Calculate stars based on health and collection
  const calculateStars = () => {
    if (health === maxHealth && collected >= 8) return 3; // Perfect run
    if (health >= 2 && collected >= 5) return 2; // Good run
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
          Made It to the Ark!
        </h2>

        <p className="text-gray-600 mb-2">
          You helped {collected} believers reach safety!
        </p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-sm text-islamic-green mb-4"
        >
          Health remaining: {health}/{maxHealth} hearts
        </motion.p>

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
                className={`w-10 h-10 ${star <= stars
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

// Main RunnerGame component
function RunnerGame({ config, onComplete }) {
  const distance = config?.distance || 1000;
  const obstacles = config?.obstacles || [];
  const collectibles = config?.collectibles || [];
  const maxHealth = config?.health || 3;
  const character = config?.character || 'believer';
  const speedIncrease = config?.speedIncrease || { every: 200, by: 0.15 };

  // State
  const [isRunning, setIsRunning] = useState(true);
  const [isJumping, setIsJumping] = useState(false);
  const [isDucking, setIsDucking] = useState(false);
  const [health, setHealth] = useState(maxHealth);
  const [distanceTraveled, setDistanceTraveled] = useState(0);
  const [collected, setCollected] = useState(0);
  const [gameSpeed, setGameSpeed] = useState(1);
  const [activeObstacles, setActiveObstacles] = useState([]);
  const [activeCollectibles, setActiveCollectibles] = useState([]);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isVictory, setIsVictory] = useState(false);
  const [invulnerable, setInvulnerable] = useState(false);
  const [isBoardingShip, setIsBoardingShip] = useState(false); // Animation state
  const [floatingMessages, setFloatingMessages] = useState([]); // Array of {id, text, type, x, y}

  const nextObstacleId = useRef(0);
  const nextCollectibleId = useRef(0);
  const lastCollisionId = useRef(null);
  const messageIdCounter = useRef(0);

  // Game loop - move distance
  useEffect(() => {
    if (!isRunning || isGameOver || isVictory) return;

    const interval = setInterval(() => {
      setDistanceTraveled((prev) => {
        const newDistance = prev + gameSpeed;
        if (newDistance >= distance) {
          // Start boarding animation
          setIsBoardingShip(true);
          setIsRunning(false);

          // Show victory screen after boarding animation
          setTimeout(() => {
            setIsVictory(true);
          }, 2000); // 2 second boarding animation

          return distance;
        }
        return newDistance;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isRunning, gameSpeed, distance, isGameOver, isVictory]);

  // ============================================
  // DIFFICULTY SETTINGS - Adjust these to change game difficulty
  // ============================================
  const DIFFICULTY = {
    // Obstacle spawn settings
    obstacleSpawnChance: 0.35,      // 0.0-1.0 (lower = fewer obstacles) [Default: 0.35]
    obstacleSpawnInterval: 1800,    // milliseconds (higher = more time between spawns) [Default: 1800]
    obstacleVariety: 0.5,           // 0.0-1.0 (higher = more obstacle types at once) [Default: 0.5]

    // Collectible spawn settings
    collectibleSpawnChance: 0.6,    // 0.0-1.0 (higher = more collectibles) [Default: 0.6]
    collectibleSpawnInterval: 1300, // milliseconds (lower = more frequent) [Default: 1300]

    // Speed settings
    baseSpeed: 1.0,                 // Starting speed multiplier [Default: 1.0]
    speedIncreaseRate: 0.1,         // Speed increase per interval (lower = slower progression) [Default: 0.1]
    speedIncreaseDistance: 250,     // Distance before speed increases (higher = slower progression) [Default: 250]

    // Invulnerability after hit
    invulnerabilityTime: 1500,      // milliseconds (higher = more forgiving) [Default: 1500]
  };
  // ============================================

  // Speed increase over distance
  useEffect(() => {
    const speedLevel = Math.floor(distanceTraveled / DIFFICULTY.speedIncreaseDistance);
    setGameSpeed(DIFFICULTY.baseSpeed + speedLevel * DIFFICULTY.speedIncreaseRate);
  }, [distanceTraveled]);

  // Spawn obstacles
  useEffect(() => {
    if (!isRunning || isGameOver || isVictory) return;

    const spawnInterval = setInterval(() => {
      if (Math.random() < DIFFICULTY.obstacleSpawnChance) {
        const obstacleTypes = obstacles.filter(() => Math.random() < DIFFICULTY.obstacleVariety);
        if (obstacleTypes.length > 0) {
          const obstacle = obstacleTypes[Math.floor(Math.random() * obstacleTypes.length)];
          setActiveObstacles((prev) => [
            ...prev,
            { ...obstacle, id: nextObstacleId.current++, position: 100 },
          ]);
        }
      }
    }, DIFFICULTY.obstacleSpawnInterval / gameSpeed);

    return () => clearInterval(spawnInterval);
  }, [isRunning, obstacles, gameSpeed, isGameOver, isVictory]);

  // Spawn collectibles
  useEffect(() => {
    if (!isRunning || isGameOver || isVictory) return;

    const spawnInterval = setInterval(() => {
      if (Math.random() < DIFFICULTY.collectibleSpawnChance) {
        const collectible = collectibles[Math.floor(Math.random() * collectibles.length)];
        if (collectible) {
          // Randomly assign height: ground, mid, or high
          const heights = ['ground', 'mid', 'high'];
          const height = heights[Math.floor(Math.random() * heights.length)];

          setActiveCollectibles((prev) => [
            ...prev,
            {
              ...collectible,
              id: nextCollectibleId.current++,
              position: 100,
              height: height
            },
          ]);
        }
      }
    }, DIFFICULTY.collectibleSpawnInterval / gameSpeed);

    return () => clearInterval(spawnInterval);
  }, [isRunning, collectibles, gameSpeed, isGameOver, isVictory]);

  // Move obstacles and collectibles
  useEffect(() => {
    if (!isRunning || isGameOver || isVictory) return;

    const interval = setInterval(() => {
      setActiveObstacles((prev) =>
        prev
          .map((obs) => ({ ...obs, position: obs.position - gameSpeed * 2 }))
          .filter((obs) => obs.position > -10)
      );

      setActiveCollectibles((prev) =>
        prev
          .map((col) => ({ ...col, position: col.position - gameSpeed * 2 }))
          .filter((col) => col.position > -10)
      );
    }, 50);

    return () => clearInterval(interval);
  }, [isRunning, gameSpeed, isGameOver, isVictory]);

  // Helper function to show floating message
  const showMessage = useCallback((type, x = 30, y = 50) => {
    const messageId = messageIdCounter.current++;
    const newMessage = { id: messageId, type, x, y };

    setFloatingMessages((prev) => [...prev, newMessage]);

    // Remove message after animation
    setTimeout(() => {
      setFloatingMessages((prev) => prev.filter((msg) => msg.id !== messageId));
    }, 1500);
  }, []);

  // Handle jump
  const handleJump = useCallback(() => {
    if (!isJumping && !isDucking && isRunning) {
      setIsJumping(true);
      setTimeout(() => setIsJumping(false), 500);
    }
  }, [isJumping, isDucking, isRunning]);

  // Handle duck
  const handleDuck = useCallback(() => {
    if (!isDucking && !isJumping && isRunning) {
      setIsDucking(true);
      setTimeout(() => setIsDucking(false), 500);
    }
  }, [isDucking, isJumping, isRunning]);

  // Handle collision
  const handleCollision = useCallback(
    (obstacle, isJumping, isDucking) => {
      if (invulnerable || lastCollisionId.current === obstacle.id) return;

      const needsJump = obstacle.action === 'jump';
      const needsDuck = obstacle.action === 'duck';

      const avoided = (needsJump && isJumping) || (needsDuck && isDucking);

      if (!avoided) {
        // Hit! Remove obstacle and damage player
        lastCollisionId.current = obstacle.id;

        // Show hit message
        showMessage('hit', 25, 40);

        setHealth((prev) => {
          const newHealth = prev - 1;
          if (newHealth <= 0) {
            setIsGameOver(true);
            setIsRunning(false);
          }
          return Math.max(0, newHealth);
        });

        // Brief invulnerability
        setInvulnerable(true);
        setTimeout(() => {
          setInvulnerable(false);
          lastCollisionId.current = null;
        }, DIFFICULTY.invulnerabilityTime);

        // Remove the obstacle that hit
        setActiveObstacles((prev) => prev.filter((o) => o.id !== obstacle.id));
      } else {
        // Successfully avoided! Show success message
        if (needsJump && isJumping) {
          showMessage('jump', 25, 35);
        } else if (needsDuck && isDucking) {
          showMessage('duck', 25, 35);
        }
      }
      // If avoided, obstacle continues past (not removed here)
    },
    [invulnerable, showMessage]
  );

  // Handle collect
  const handleCollect = useCallback((collectible) => {
    // Show collect message
    showMessage('collect', 25, 45);

    setCollected((prev) => prev + 1);
    setActiveCollectibles((prev) => prev.filter((c) => c.id !== collectible.id));
  }, [showMessage]);

  // Handle keyboard/touch input
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        handleJump();
      } else if (e.code === 'ArrowDown') {
        e.preventDefault();
        handleDuck();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleJump, handleDuck]);

  // Handle reset
  const handleReset = () => {
    setIsRunning(true);
    setIsJumping(false);
    setIsDucking(false);
    setHealth(maxHealth);
    setDistanceTraveled(0);
    setCollected(0);
    setGameSpeed(1);
    setActiveObstacles([]);
    setActiveCollectibles([]);
    setIsGameOver(false);
    setIsVictory(false);
    setInvulnerable(false);
    setIsBoardingShip(false);
    setFloatingMessages([]);
    nextObstacleId.current = 0;
    nextCollectibleId.current = 0;
    lastCollisionId.current = null;
    messageIdCounter.current = 0;
  };

  return (
    <div className="flex-1 flex flex-col p-4 relative">
      {/* HUD */}
      <div className="mb-3 space-y-2">
        <div className="flex items-center justify-between gap-4">
          <HealthDisplay health={health} maxHealth={maxHealth} />
          <div className="bg-islamic-gold/20 px-3 py-1.5 rounded-full">
            <span className="text-sm font-bold text-islamic-gold">
              Collected: {collected}
            </span>
          </div>
        </div>
        <DistanceProgress current={distanceTraveled} target={distance} />
      </div>

      {/* Game area */}
      <div
        className="flex-1 relative rounded-2xl overflow-hidden bg-gradient-to-b from-sky-300 to-green-200 border-2 border-amber-200 cursor-pointer"
        onClick={handleJump}
        onContextMenu={(e) => {
          e.preventDefault();
          handleDuck();
        }}
      >
        {/* Floating messages */}
        <AnimatePresence>
          {floatingMessages.map((message) => (
            <FloatingMessage key={message.id} message={message} />
          ))}
        </AnimatePresence>

        {/* Parallax backgrounds */}
        <BackgroundLayer speed={0.5} emoji="🌳" count={4} />
        <BackgroundLayer speed={1} emoji="☁️" count={6} />

        {/* Ground */}
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-amber-800" />

        {/* Character */}
        <Character
          isJumping={isJumping}
          isDucking={isDucking}
          sprite={character}
          isBoardingShip={isBoardingShip}
        />

        {/* Obstacles */}
        <AnimatePresence>
          {activeObstacles.map((obstacle) => (
            <Obstacle
              key={obstacle.id}
              obstacle={obstacle}
              position={obstacle.position}
              onCollision={handleCollision}
              isJumping={isJumping}
              isDucking={isDucking}
            />
          ))}
        </AnimatePresence>

        {/* Collectibles */}
        <AnimatePresence>
          {activeCollectibles.map((collectible) => (
            <Collectible
              key={collectible.id}
              collectible={collectible}
              position={collectible.position}
              height={collectible.height || 'mid'}
              onCollect={handleCollect}
              isJumping={isJumping}
              isDucking={isDucking}
            />
          ))}
        </AnimatePresence>

        {/* Ark in distance (when close) */}
        {distanceTraveled > distance * 0.7 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: 1,
              scale: isBoardingShip ? 1.5 : 1, // Grow larger when boarding
              x: isBoardingShip ? -50 : 0 // Move slightly left when boarding
            }}
            transition={{ duration: 2, ease: 'easeInOut' }}
            className="absolute right-10 bottom-10 text-6xl"
          >
            🚢
          </motion.div>
        )}
      </div>

      {/* Instructions */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center text-gray-600 text-sm mt-3"
      >
        Tap to jump • Right-click to duck • Avoid obstacles!
      </motion.p>

      {/* Game Over overlay */}
      <AnimatePresence>
        {isGameOver && (
          <GameOverOverlay
            distance={distanceTraveled}
            target={distance}
            collected={collected}
            onRetry={handleReset}
          />
        )}
      </AnimatePresence>

      {/* Victory overlay */}
      <AnimatePresence>
        {isVictory && (
          <VictoryOverlay
            collected={collected}
            health={health}
            maxHealth={maxHealth}
            onComplete={onComplete}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default RunnerGame;
