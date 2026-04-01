import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Sparkles, RotateCcw, CheckCircle, XCircle } from 'lucide-react';

/**
 * SortingGame Component
 * A drag-and-drop sorting game where players categorize items
 */

// Progress display
function ProgressDisplay({ sorted, total }) {
  const progress = (sorted / total) * 100;

  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm text-gray-500 mb-1">
        <span>{sorted} of {total} items sorted</span>
      </div>
      <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
          className="h-full bg-gradient-to-r from-islamic-green to-emerald-400 rounded-full"
        />
      </div>
    </div>
  );
}

// Draggable item card
function ItemCard({ item, onDragStart, onDragEnd, isDragging, disabled }) {
  const [dragPosition, setDragPosition] = useState({ x: 0, y: 0 });
  const [startPosition, setStartPosition] = useState({ x: 0, y: 0 });

  const handleDragStart = (e) => {
    if (disabled) return;
    
    const clientX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
    const clientY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;
    
    setStartPosition({ x: clientX, y: clientY });
    onDragStart(item);
  };

  const handleDragMove = (e) => {
    if (!isDragging || disabled) return;
    
    const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
    const clientY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;
    
    setDragPosition({
      x: clientX - startPosition.x,
      y: clientY - startPosition.y,
    });
  };

  const handleDragEnd = (e) => {
    if (disabled) return;
    
    const clientX = e.type === 'touchend' ? e.changedTouches[0].clientX : e.clientX;
    const clientY = e.type === 'touchend' ? e.changedTouches[0].clientY : e.clientY;
    
    onDragEnd(item, { x: clientX, y: clientY });
    setDragPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      className={`
        bg-white rounded-xl p-3 shadow-md border-2 border-amber-200
        cursor-grab active:cursor-grabbing select-none
        ${disabled ? 'opacity-50 pointer-events-none' : ''}
      `}
      animate={{
        x: isDragging ? dragPosition.x : 0,
        y: isDragging ? dragPosition.y : 0,
        scale: isDragging ? 1.1 : 1,
        zIndex: isDragging ? 50 : 1,
      }}
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      onMouseDown={handleDragStart}
      onMouseMove={handleDragMove}
      onMouseUp={handleDragEnd}
      onTouchStart={handleDragStart}
      onTouchMove={handleDragMove}
      onTouchEnd={handleDragEnd}
      drag={!disabled}
      dragMomentum={false}
      dragElastic={0}
    >
      <p className="text-center font-medium text-gray-700 text-sm">
        {item.name}
      </p>
    </motion.div>
  );
}

// Drop zone (category basket)
function DropZone({ category, isHighlighted, items }) {
  return (
    <motion.div
      className={`
        rounded-2xl p-4 border-4 border-dashed transition-all min-h-[200px]
        ${isHighlighted
          ? `border-${category.color}-400 bg-${category.color}-50 scale-105`
          : `border-${category.color}-200 bg-${category.color}-50/30`
        }
      `}
      animate={{
        scale: isHighlighted ? 1.05 : 1,
        borderColor: isHighlighted ? category.color : undefined,
      }}
    >
      <h3
        className={`text-lg font-bold text-center mb-3 text-${category.color}-700`}
        style={{ fontFamily: "'Fredoka One', sans-serif" }}
      >
        {category.name}
      </h3>

      {/* Items in this category */}
      <div className="space-y-2">
        <AnimatePresence>
          {items.map((item) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.8, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className={`
                bg-white rounded-lg p-2 shadow-sm border-2
                border-${category.color}-300
              `}
            >
              <p className="text-sm text-center text-gray-700 font-medium">
                {item.name}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Empty state */}
      {items.length === 0 && (
        <div className="flex items-center justify-center h-32 text-gray-400">
          <p className="text-sm">Drop items here</p>
        </div>
      )}
    </motion.div>
  );
}

// Fact popup (shows when correct)
function FactPopup({ fact, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="fixed bottom-20 left-1/2 transform -translate-x-1/2 z-50 max-w-sm mx-4"
    >
      <div className="bg-islamic-green text-white rounded-xl p-4 shadow-2xl">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p className="text-sm">{fact}</p>
        </div>
      </div>
    </motion.div>
  );
}

// Feedback animation (correct/incorrect)
function FeedbackAnimation({ type, position }) {
  const isCorrect = type === 'correct';

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 0] }}
      transition={{ duration: 0.6 }}
      className="fixed pointer-events-none z-40"
      style={{
        left: position.x,
        top: position.y,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {isCorrect ? (
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
          <CheckCircle className="w-10 h-10 text-white" />
        </div>
      ) : (
        <div className="w-16 h-16 bg-red-400 rounded-full flex items-center justify-center shadow-lg">
          <XCircle className="w-10 h-10 text-white" />
        </div>
      )}
    </motion.div>
  );
}

// Celebration overlay
function CelebrationOverlay({ correctCount, total, onComplete }) {
  // Calculate stars based on accuracy
  const accuracy = correctCount / total;
  const calculateStars = () => {
    if (accuracy === 1) return 3; // Perfect
    if (accuracy >= 0.8) return 2; // Good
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
          All Sorted!
        </h2>

        <p className="text-gray-600 mb-2">
          You sorted all {total} items!
        </p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-sm text-islamic-green mb-4"
        >
          {correctCount} correct on first try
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

// Main SortingGame component
function SortingGame({ config, onComplete }) {
  const items = config?.items || [];
  const categories = config?.categories || {
    correct: { name: 'Correct', color: 'green' },
    incorrect: { name: 'Incorrect', color: 'red' },
  };
  const title = config?.title || 'Sort the items!';

  // State
  const [unsortedItems, setUnsortedItems] = useState(items);
  const [correctItems, setCorrectItems] = useState([]);
  const [incorrectItems, setIncorrectItems] = useState([]);
  const [draggingItem, setDraggingItem] = useState(null);
  const [highlightedZone, setHighlightedZone] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [currentFact, setCurrentFact] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [dropZoneRefs, setDropZoneRefs] = useState({ correct: null, incorrect: null });

  // Check for completion
  useEffect(() => {
    if (unsortedItems.length === 0 && items.length > 0) {
      setTimeout(() => setIsComplete(true), 500);
    }
  }, [unsortedItems.length, items.length]);

  // Handle drag start
  const handleDragStart = useCallback((item) => {
    setDraggingItem(item);
  }, []);

  // Handle drag end
  const handleDragEnd = useCallback((item, position) => {
    if (!draggingItem) return;

    // Check which drop zone the item was dropped on
    const correctZone = document.getElementById('drop-zone-correct');
    const incorrectZone = document.getElementById('drop-zone-incorrect');

    let droppedZone = null;

    if (correctZone) {
      const rect = correctZone.getBoundingClientRect();
      if (
        position.x >= rect.left &&
        position.x <= rect.right &&
        position.y >= rect.top &&
        position.y <= rect.bottom
      ) {
        droppedZone = 'correct';
      }
    }

    if (!droppedZone && incorrectZone) {
      const rect = incorrectZone.getBoundingClientRect();
      if (
        position.x >= rect.left &&
        position.x <= rect.right &&
        position.y >= rect.top &&
        position.y <= rect.bottom
      ) {
        droppedZone = 'incorrect';
      }
    }

    if (droppedZone) {
      const isCorrectChoice = (droppedZone === 'correct' && item.correct) ||
                              (droppedZone === 'incorrect' && !item.correct);

      // Show feedback
      setFeedback({
        type: isCorrectChoice ? 'correct' : 'incorrect',
        position,
      });

      setTimeout(() => setFeedback(null), 600);

      if (isCorrectChoice) {
        // Correct placement
        setUnsortedItems(prev => prev.filter(i => i.name !== item.name));
        
        if (droppedZone === 'correct') {
          setCorrectItems(prev => [...prev, item]);
        } else {
          setIncorrectItems(prev => [...prev, item]);
        }

        setCorrectCount(prev => prev + 1);

        // Show fact if available
        if (item.fact) {
          setCurrentFact(item.fact);
        }
      } else {
        // Incorrect placement - item bounces back
        // Item stays in unsortedItems
      }
    }

    setDraggingItem(null);
    setHighlightedZone(null);
  }, [draggingItem]);

  // Handle reset
  const handleReset = () => {
    setUnsortedItems(items);
    setCorrectItems([]);
    setIncorrectItems([]);
    setDraggingItem(null);
    setHighlightedZone(null);
    setFeedback(null);
    setCurrentFact(null);
    setCorrectCount(0);
    setIsComplete(false);
  };

  // Handle fact popup close
  const handleFactClose = () => {
    setCurrentFact(null);
  };

  return (
    <div className="flex-1 flex flex-col p-4 relative">
      {/* Progress */}
      <ProgressDisplay
        sorted={correctItems.length + incorrectItems.length}
        total={items.length}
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

      {/* Drop zones */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div id="drop-zone-correct">
          <DropZone
            category={categories.correct}
            isHighlighted={highlightedZone === 'correct'}
            items={correctItems}
          />
        </div>
        <div id="drop-zone-incorrect">
          <DropZone
            category={categories.incorrect}
            isHighlighted={highlightedZone === 'incorrect'}
            items={incorrectItems}
          />
        </div>
      </div>

      {/* Unsorted items */}
      <div className="bg-amber-50 rounded-xl p-4 border-2 border-amber-200">
        <h3 className="text-sm font-bold text-center text-gray-600 mb-3">
          Drag items to sort them
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {unsortedItems.map((item) => (
            <ItemCard
              key={item.name}
              item={item}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              isDragging={draggingItem?.name === item.name}
              disabled={false}
            />
          ))}
        </div>

        {/* Empty state */}
        {unsortedItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-400 py-8"
          >
            <CheckCircle className="w-12 h-12 mx-auto mb-2 text-green-400" />
            <p className="text-sm">All items sorted!</p>
          </motion.div>
        )}
      </div>

      {/* Feedback animation */}
      <AnimatePresence>
        {feedback && (
          <FeedbackAnimation
            type={feedback.type}
            position={feedback.position}
          />
        )}
      </AnimatePresence>

      {/* Fact popup */}
      <AnimatePresence>
        {currentFact && (
          <FactPopup fact={currentFact} onClose={handleFactClose} />
        )}
      </AnimatePresence>

      {/* Completion overlay */}
      <AnimatePresence>
        {isComplete && (
          <CelebrationOverlay
            correctCount={correctCount}
            total={items.length}
            onComplete={onComplete}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default SortingGame;
