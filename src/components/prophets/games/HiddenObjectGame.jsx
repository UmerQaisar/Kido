import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Sparkles, Clock, Eye, ZoomIn, ZoomOut, RotateCcw, HelpCircle } from 'lucide-react';

/**
 * HiddenObjectGame Component
 * A find-the-hidden-objects game where players tap on items in a scene
 */

// Timer display component
function TimerDisplay({ timeRemaining, totalTime }) {
  const percentage = (timeRemaining / totalTime) * 100;
  const isLow = timeRemaining <= 10;

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center gap-2">
      <Clock className={`w-5 h-5 ${isLow ? 'text-red-500' : 'text-islamic-green'}`} />
      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden min-w-[60px]">
        <motion.div
          className={`h-full rounded-full ${isLow ? 'bg-red-500' : 'bg-islamic-green'}`}
          initial={{ width: '100%' }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <motion.span
        className={`font-bold text-sm min-w-[40px] ${isLow ? 'text-red-500' : 'text-gray-700'}`}
        animate={isLow ? { scale: [1, 1.1, 1] } : {}}
        transition={{ repeat: Infinity, duration: 0.5 }}
      >
        {formatTime(timeRemaining)}
      </motion.span>
    </div>
  );
}

// Progress display component
function ProgressDisplay({ found, total }) {
  return (
    <div className="flex items-center gap-2 bg-islamic-green/10 px-3 py-1.5 rounded-full">
      <Eye className="w-4 h-4 text-islamic-green" />
      <span className="text-sm font-semibold text-islamic-green">
        {found} / {total}
      </span>
    </div>
  );
}

// Found item indicator (shows when item is found)
function FoundIndicator({ target, onAnimationComplete }) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 1] }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ duration: 0.5 }}
      onAnimationComplete={onAnimationComplete}
      className="absolute pointer-events-none"
      style={{
        left: `${target.x}%`,
        top: `${target.y}%`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      <div className="relative">
        {/* Glow ring */}
        <motion.div
          className="absolute inset-0 rounded-full bg-green-400/50"
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          style={{
            width: `${(target.radius || 30) * 2}px`,
            height: `${(target.radius || 30) * 2}px`,
            transform: 'translate(-50%, -50%)',
            left: '50%',
            top: '50%',
          }}
        />
        {/* Check mark */}
        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="text-white text-lg"
          >
            ✓
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}

// Hint indicator (briefly shows location)
function HintIndicator({ target }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1.2, 1.2, 0.5] }}
      transition={{ duration: 2, times: [0, 0.2, 0.8, 1] }}
      className="absolute pointer-events-none"
      style={{
        left: `${target.x}%`,
        top: `${target.y}%`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      <div
        className="rounded-full border-4 border-islamic-gold border-dashed animate-spin"
        style={{
          width: `${(target.radius || 30) * 2.5}px`,
          height: `${(target.radius || 30) * 2.5}px`,
          animationDuration: '2s',
        }}
      />
    </motion.div>
  );
}

// Wrong tap indicator
function WrongTapIndicator({ position }) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 1 }}
      animate={{ scale: 1.5, opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="absolute pointer-events-none"
      style={{
        left: position.x,
        top: position.y,
        transform: 'translate(-50%, -50%)',
      }}
    >
      <div className="w-8 h-8 rounded-full border-2 border-red-400 flex items-center justify-center">
        <span className="text-red-400 text-sm">✗</span>
      </div>
    </motion.div>
  );
}

// Celebration overlay
function CelebrationOverlay({ timeRemaining, totalTime, foundCount, onComplete }) {
  // Calculate stars based on time remaining
  const calculateStars = () => {
    const timeRatio = timeRemaining / totalTime;
    if (timeRatio >= 0.5) return 3; // Found all with lots of time left
    if (timeRatio >= 0.2) return 2; // Found all with some time left
    return 1; // Just made it
  };

  const stars = calculateStars();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-30 rounded-2xl"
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
          All Found!
        </h2>

        <p className="text-gray-600 mb-2">
          You found all {foundCount} hidden items!
        </p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-sm text-islamic-green mb-4"
        >
          Time remaining: {Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}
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

// Time's up overlay
function TimeUpOverlay({ foundCount, totalCount, onRetry }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-30 rounded-2xl"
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
          className="w-16 h-16 mx-auto mb-4 bg-amber-100 rounded-full flex items-center justify-center"
        >
          <Clock className="w-8 h-8 text-amber-600" />
        </motion.div>

        <h2
          className="text-2xl font-bold text-amber-600 mb-2"
          style={{ fontFamily: "'Fredoka One', sans-serif" }}
        >
          Time's Up!
        </h2>

        <p className="text-gray-600 mb-4">
          You found {foundCount} of {totalCount} items.
          <br />
          Let's try again!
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

// Main HiddenObjectGame component
function HiddenObjectGame({ config, onComplete }) {
  // Accept either naming convention from game data
  // backgroundImage must be a valid path (starts with / or http), not just an identifier
  const rawBackgroundImage = config?.backgroundImage || config?.scene;
  const backgroundImage = rawBackgroundImage && (rawBackgroundImage.startsWith('/') || rawBackgroundImage.startsWith('http'))
    ? rawBackgroundImage
    : null;
  const sceneId = config?.scene; // Keep scene ID for placeholder display
  const rawTargets = config?.targets || config?.believers || config?.animals || [];
  const timeLimit = config?.timeLimit || 60;
  const title = config?.title || 'Find the hidden items!';
  const hint = config?.hint || config?.sceneDescription || 'Tap on the hidden items';
  const maxHints = config?.maxHints ?? config?.hintsAvailable ?? 2;

  // Ensure all targets have a radius
  const targets = rawTargets.map(t => ({
    ...t,
    radius: t.radius || 30
  }));

  const containerRef = useRef(null);
  const imageRef = useRef(null);

  // State
  const [timeRemaining, setTimeRemaining] = useState(timeLimit);
  const [foundItems, setFoundItems] = useState([]);
  const [isComplete, setIsComplete] = useState(false);
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [hintTarget, setHintTarget] = useState(null);
  const [wrongTaps, setWrongTaps] = useState([]);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isPaused, setIsPaused] = useState(false);

  // Timer effect
  useEffect(() => {
    if (isComplete || isTimeUp || isPaused) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          setIsTimeUp(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isComplete, isTimeUp, isPaused]);

  // Check for completion
  useEffect(() => {
    if (foundItems.length === targets.length && targets.length > 0) {
      setIsComplete(true);
    }
  }, [foundItems.length, targets.length]);

  // Handle tap on scene
  const handleSceneTap = useCallback((e) => {
    if (isComplete || isTimeUp || isDragging) return;

    const rect = imageRef.current?.getBoundingClientRect();
    if (!rect) return;

    // Calculate tap position as percentage
    const tapX = ((e.clientX - rect.left) / rect.width) * 100;
    const tapY = ((e.clientY - rect.top) / rect.height) * 100;

    // Check if tap is within any target
    let foundTarget = null;
    for (const target of targets) {
      if (foundItems.includes(target.id)) continue;

      const distance = Math.sqrt(
        Math.pow(tapX - target.x, 2) + Math.pow(tapY - target.y, 2)
      );

      // Convert radius from pixels to percentage (assuming 400px base width)
      const radiusPercent = (target.radius || 30) / 4;

      if (distance <= radiusPercent) {
        foundTarget = target;
        break;
      }
    }

    if (foundTarget) {
      // Found an item!
      setFoundItems((prev) => [...prev, foundTarget.id]);
    } else {
      // Wrong tap
      const wrongId = Date.now();
      setWrongTaps((prev) => [...prev, { id: wrongId, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
      setTimeout(() => {
        setWrongTaps((prev) => prev.filter((t) => t.id !== wrongId));
      }, 400);
    }
  }, [isComplete, isTimeUp, isDragging, targets, foundItems]);

  // Handle hint
  const handleHint = () => {
    if (hintsUsed >= maxHints) return;

    const unfoundTargets = targets.filter((t) => !foundItems.includes(t.id));
    if (unfoundTargets.length === 0) return;

    const randomTarget = unfoundTargets[Math.floor(Math.random() * unfoundTargets.length)];
    setHintTarget(randomTarget);
    setHintsUsed((prev) => prev + 1);

    // Hide hint after animation
    setTimeout(() => setHintTarget(null), 2000);
  };

  // Handle zoom
  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.5, 3));
  };

  const handleZoomOut = () => {
    setScale((prev) => {
      const newScale = Math.max(prev - 0.5, 1);
      if (newScale === 1) {
        setPosition({ x: 0, y: 0 });
      }
      return newScale;
    });
  };

  // Handle pan/drag
  const handleMouseDown = (e) => {
    if (scale > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && scale > 1) {
      const newX = e.clientX - dragStart.x;
      const newY = e.clientY - dragStart.y;

      // Limit panning
      const maxPan = (scale - 1) * 150;
      setPosition({
        x: Math.max(-maxPan, Math.min(maxPan, newX)),
        y: Math.max(-maxPan, Math.min(maxPan, newY)),
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Handle reset
  const handleReset = () => {
    setTimeRemaining(timeLimit);
    setFoundItems([]);
    setIsComplete(false);
    setIsTimeUp(false);
    setHintsUsed(0);
    setHintTarget(null);
    setWrongTaps([]);
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  // Touch handlers for mobile
  const handleTouchStart = (e) => {
    if (scale > 1 && e.touches.length === 1) {
      const touch = e.touches[0];
      setIsDragging(true);
      setDragStart({ x: touch.clientX - position.x, y: touch.clientY - position.y });
    }
  };

  const handleTouchMove = (e) => {
    if (isDragging && scale > 1 && e.touches.length === 1) {
      const touch = e.touches[0];
      const newX = touch.clientX - dragStart.x;
      const newY = touch.clientY - dragStart.y;

      const maxPan = (scale - 1) * 150;
      setPosition({
        x: Math.max(-maxPan, Math.min(maxPan, newX)),
        y: Math.max(-maxPan, Math.min(maxPan, newY)),
      });
    }
  };

  const handleTouchEnd = (e) => {
    if (!isDragging && e.changedTouches.length === 1) {
      // Simulate click for tap
      const touch = e.changedTouches[0];
      handleSceneTap({ clientX: touch.clientX, clientY: touch.clientY });
    }
    setIsDragging(false);
  };

  return (
    <div className="flex-1 flex flex-col p-4 relative">
      {/* Header controls */}
      <div className="mb-3 space-y-2">
        {/* Timer and progress row */}
        <div className="flex items-center justify-between gap-4">
          <TimerDisplay timeRemaining={timeRemaining} totalTime={timeLimit} />
          <ProgressDisplay found={foundItems.length} total={targets.length} />
        </div>

        {/* Hint text */}
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-gray-600 text-sm font-medium"
        >
          {hint}
        </motion.p>
      </div>

      {/* Controls */}
      <div className="flex justify-between items-center mb-3">
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleZoomIn}
            disabled={scale >= 3}
            className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-600 disabled:opacity-50"
          >
            <ZoomIn className="w-5 h-5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleZoomOut}
            disabled={scale <= 1}
            className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-600 disabled:opacity-50"
          >
            <ZoomOut className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="flex gap-2">
          {maxHints > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleHint}
              disabled={hintsUsed >= maxHints || foundItems.length === targets.length}
              className={`flex items-center gap-1 px-3 py-2 text-sm rounded-lg ${
                hintsUsed >= maxHints
                  ? 'bg-gray-100 text-gray-400'
                  : 'bg-islamic-gold/20 text-islamic-gold hover:bg-islamic-gold/30'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              Hint ({maxHints - hintsUsed})
            </motion.button>
          )}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-600"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </motion.button>
        </div>
      </div>

      {/* Game scene */}
      <div
        ref={containerRef}
        className="flex-1 relative rounded-2xl overflow-hidden bg-gradient-to-br from-amber-100 to-amber-50 shadow-inner border-2 border-amber-200"
        style={{ cursor: scale > 1 ? 'grab' : 'crosshair' }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Scene image */}
        <motion.div
          ref={imageRef}
          className="w-full h-full relative"
          animate={{
            scale,
            x: position.x,
            y: position.y,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          onClick={handleSceneTap}
          style={{
            cursor: isDragging ? 'grabbing' : undefined,
          }}
        >
          {backgroundImage ? (
            <img
              src={backgroundImage}
              alt={title}
              className="w-full h-full object-contain"
              draggable={false}
            />
          ) : (
            // Placeholder scene when no image - shows guidance for adding scene
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-green-100 to-blue-100">
              <div className="text-center text-gray-500 p-4">
                <Eye className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p className="text-sm font-medium mb-1">Scene Image Needed</p>
                {sceneId && (
                  <p className="text-xs font-mono bg-gray-200 px-2 py-1 rounded mb-2">
                    {sceneId}
                  </p>
                )}
                <p className="text-xs opacity-75">
                  {targets.length > 0
                    ? `${targets.length} items configured to find`
                    : 'Add scene image and targets to config'}
                </p>
              </div>
            </div>
          )}

          {/* Target hitboxes (invisible, for debugging set opacity higher) */}
          {targets.map((target) => (
            <div
              key={target.id}
              className="absolute rounded-full"
              style={{
                left: `${target.x}%`,
                top: `${target.y}%`,
                width: `${(target.radius || 30) * 2}px`,
                height: `${(target.radius || 30) * 2}px`,
                transform: 'translate(-50%, -50%)',
                // border: '2px dashed rgba(255,0,0,0.3)', // Uncomment for debugging
              }}
            />
          ))}

          {/* Found item indicators */}
          {targets.map((target) =>
            foundItems.includes(target.id) ? (
              <FoundIndicator key={`found-${target.id}`} target={target} />
            ) : null
          )}

          {/* Hint indicator */}
          <AnimatePresence>
            {hintTarget && <HintIndicator key="hint" target={hintTarget} />}
          </AnimatePresence>

          {/* Wrong tap indicators */}
          <AnimatePresence>
            {wrongTaps.map((tap) => (
              <WrongTapIndicator key={tap.id} position={tap} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Zoom indicator */}
        {scale > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded-full"
          >
            {scale.toFixed(1)}x
          </motion.div>
        )}
      </div>

      {/* Found items list */}
      {foundItems.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3"
        >
          <div className="flex flex-wrap gap-2 justify-center">
            {foundItems.map((itemId) => {
              const item = targets.find((t) => t.id === itemId);
              return (
                <motion.div
                  key={itemId}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-medium"
                >
                  ✓ {item?.name || itemId}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Completion overlay */}
      <AnimatePresence>
        {isComplete && (
          <CelebrationOverlay
            timeRemaining={timeRemaining}
            totalTime={timeLimit}
            foundCount={foundItems.length}
            onComplete={onComplete}
          />
        )}
      </AnimatePresence>

      {/* Time's up overlay */}
      <AnimatePresence>
        {isTimeUp && !isComplete && (
          <TimeUpOverlay
            foundCount={foundItems.length}
            totalCount={targets.length}
            onRetry={handleReset}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default HiddenObjectGame;
