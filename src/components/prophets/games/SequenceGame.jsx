import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DndContext,
  DragOverlay,
  useSensor,
  useSensors,
  PointerSensor,
  TouchSensor,
  closestCenter,
} from '@dnd-kit/core';
import { useDraggable, useDroppable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Star, Sparkles, RotateCcw, HelpCircle } from 'lucide-react';

/**
 * SequenceGame Component
 * A drag-and-drop game for ordering events in the correct sequence
 */

// Shuffle array helper
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Draggable card component
function DraggableCard({ event, isPlaced, isDragging }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: event.id,
    disabled: isPlaced,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    opacity: isDragging ? 0.5 : 1,
  };

  if (isPlaced) return null;

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`
        p-4 bg-gradient-to-br from-white to-amber-50 rounded-xl shadow-lg border-2 border-amber-200
        cursor-grab active:cursor-grabbing touch-none select-none
        hover:shadow-xl hover:border-islamic-green/50 transition-shadow
      `}
    >
      <p className="text-sm md:text-base font-medium text-gray-700 text-center" style={{ fontFamily: "'Nunito', sans-serif" }}>
        {event.text}
      </p>
    </motion.div>
  );
}

// Drag overlay card (shown while dragging)
function DragOverlayCard({ event }) {
  return (
    <div className="p-4 bg-gradient-to-br from-islamic-green/10 to-emerald-50 rounded-xl shadow-2xl border-2 border-islamic-green">
      <p className="text-sm md:text-base font-medium text-islamic-green text-center" style={{ fontFamily: "'Nunito', sans-serif" }}>
        {event.text}
      </p>
    </div>
  );
}

// Droppable slot component
function DroppableSlot({ position, placedEvent, isCorrect, isOver, showHint }) {
  const { setNodeRef, isOver: isDragOver } = useDroppable({
    id: `slot-${position}`,
  });

  return (
    <motion.div
      ref={setNodeRef}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: position * 0.1 }}
      className={`
        relative flex items-center gap-3 p-3 rounded-xl border-2 border-dashed transition-all min-h-[70px]
        ${placedEvent
          ? isCorrect
            ? 'bg-green-50 border-green-400'
            : 'bg-red-50 border-red-300'
          : isDragOver || isOver
            ? 'bg-islamic-green/10 border-islamic-green'
            : 'bg-gray-50 border-gray-300'
        }
      `}
    >
      {/* Position number */}
      <div className={`
        w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0
        ${placedEvent
          ? isCorrect
            ? 'bg-green-500 text-white'
            : 'bg-red-400 text-white'
          : 'bg-islamic-green/20 text-islamic-green'
        }
      `}>
        {position}
      </div>

      {/* Placed card or placeholder */}
      {placedEvent ? (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex-1"
        >
          <p className={`text-sm md:text-base font-medium ${isCorrect ? 'text-green-700' : 'text-red-600'}`} style={{ fontFamily: "'Nunito', sans-serif" }}>
            {placedEvent.text}
          </p>
          {isCorrect && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-2 right-2 text-green-500"
            >
              ✓
            </motion.span>
          )}
        </motion.div>
      ) : (
        <p className="flex-1 text-gray-400 text-sm italic">
          {showHint ? `Hint: What happens ${position === 1 ? 'first' : position === 2 ? 'second' : `at step ${position}`}?` : 'Drop a card here'}
        </p>
      )}
    </motion.div>
  );
}

// Progress bar component
function ProgressBar({ current, total }) {
  const percentage = (current / total) * 100;

  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm text-gray-500 mb-1">
        <span>{current} of {total} placed correctly</span>
        <span>{Math.round(percentage)}%</span>
      </div>
      <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5 }}
          className="h-full bg-gradient-to-r from-islamic-green to-emerald-400 rounded-full"
        />
      </div>
    </div>
  );
}

// Celebration overlay
function CelebrationOverlay({ attempts, totalEvents, onComplete }) {
  // Calculate stars based on attempts
  const perfectAttempts = totalEvents; // One attempt per event minimum
  const calculateStars = () => {
    const ratio = perfectAttempts / attempts;
    if (ratio >= 0.8) return 3;
    if (ratio >= 0.5) return 2;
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
          Perfect Order!
        </h2>

        <p className="text-gray-600 mb-4">
          You arranged all {totalEvents} events correctly!
        </p>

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

// Main SequenceGame component
function SequenceGame({ config, onComplete }) {
  const events = config?.events || [];
  const hintsEnabled = config?.hints ?? true;

  // Shuffle events on initial load
  const shuffledEvents = useMemo(() => shuffleArray(events), [events]);

  // State
  const [placements, setPlacements] = useState({}); // { slotPosition: eventId }
  const [attempts, setAttempts] = useState(0);
  const [activeId, setActiveId] = useState(null);
  const [wrongPlacement, setWrongPlacement] = useState(null);
  const [showHints, setShowHints] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  // Sensors for drag and drop
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 150,
        tolerance: 8,
      },
    })
  );

  // Get placed event IDs
  const placedEventIds = Object.values(placements);

  // Count correct placements
  const correctPlacements = Object.entries(placements).filter(([slot, eventId]) => {
    const event = events.find(e => e.id === eventId);
    return event && event.order === parseInt(slot);
  }).length;

  // Handle drag start
  const handleDragStart = (event) => {
    setActiveId(event.active.id);
    setWrongPlacement(null);
  };

  // Handle drag end
  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const eventId = active.id;
    const slotId = over.id;

    // Check if dropped on a slot
    if (typeof slotId === 'string' && slotId.startsWith('slot-')) {
      const position = parseInt(slotId.replace('slot-', ''));
      const draggedEvent = events.find(e => e.id === eventId);

      setAttempts(prev => prev + 1);

      // Check if correct position
      if (draggedEvent && draggedEvent.order === position) {
        // Correct placement
        setPlacements(prev => ({
          ...prev,
          [position]: eventId,
        }));

        // Check if all placed correctly
        const newPlacements = { ...placements, [position]: eventId };
        const allCorrect = events.every(e => {
          return newPlacements[e.order] === e.id;
        });

        if (allCorrect) {
          setTimeout(() => setIsComplete(true), 500);
        }
      } else {
        // Wrong placement - show feedback
        setWrongPlacement({ eventId, position });
        setTimeout(() => setWrongPlacement(null), 1000);
      }
    }
  };

  // Handle reset
  const handleReset = () => {
    setPlacements({});
    setAttempts(0);
    setWrongPlacement(null);
    setIsComplete(false);
  };

  // Get active event for drag overlay
  const activeEvent = activeId ? events.find(e => e.id === activeId) : null;

  return (
    <div className="flex-1 flex flex-col p-4 relative">
      {/* Progress bar */}
      <ProgressBar current={correctPlacements} total={events.length} />

      {/* Controls */}
      <div className="flex justify-between items-center mb-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleReset}
          className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-600"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </motion.button>

        {hintsEnabled && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowHints(!showHints)}
            className={`flex items-center gap-2 px-3 py-2 text-sm rounded-lg ${
              showHints ? 'bg-islamic-gold/20 text-islamic-gold' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            Hints
          </motion.button>
        )}
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex-1 flex flex-col lg:flex-row gap-4">
          {/* Event cards (unplaced) */}
          <div className="lg:w-1/2 order-2 lg:order-1">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Events to arrange
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {shuffledEvents.map(event => (
                <DraggableCard
                  key={event.id}
                  event={event}
                  isPlaced={placedEventIds.includes(event.id)}
                  isDragging={activeId === event.id}
                />
              ))}
            </div>

            {/* Show message when all cards placed */}
            {placedEventIds.length === events.length && !isComplete && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-amber-600 mt-4 font-medium"
              >
                Almost there! Some events need to be in different positions.
              </motion.p>
            )}
          </div>

          {/* Drop slots */}
          <div className="lg:w-1/2 order-1 lg:order-2">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Correct order (1 to {events.length})
            </h3>
            <div className="space-y-3">
              {events.map((_, index) => {
                const position = index + 1;
                const placedEventId = placements[position];
                const placedEvent = placedEventId ? events.find(e => e.id === placedEventId) : null;
                const isCorrect = placedEvent && placedEvent.order === position;
                const isWrongHere = wrongPlacement?.position === position;

                return (
                  <motion.div
                    key={position}
                    animate={isWrongHere ? { x: [0, -10, 10, -10, 10, 0] } : {}}
                    transition={{ duration: 0.4 }}
                  >
                    <DroppableSlot
                      position={position}
                      placedEvent={placedEvent}
                      isCorrect={isCorrect}
                      isOver={false}
                      showHint={showHints && !placedEvent}
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Drag overlay */}
        <DragOverlay>
          {activeEvent && <DragOverlayCard event={activeEvent} />}
        </DragOverlay>
      </DndContext>

      {/* Wrong placement feedback */}
      <AnimatePresence>
        {wrongPlacement && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full shadow-lg font-medium"
          >
            Not quite! Try a different spot.
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completion overlay */}
      <AnimatePresence>
        {isComplete && (
          <CelebrationOverlay
            attempts={attempts}
            totalEvents={events.length}
            onComplete={onComplete}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default SequenceGame;
