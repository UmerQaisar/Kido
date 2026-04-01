import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  DndContext,
  DragOverlay,
  useSensor,
  useSensors,
  PointerSensor,
  TouchSensor,
  useDraggable,
  useDroppable,
} from '@dnd-kit/core';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, X } from 'lucide-react';
import { getLevelById } from '../data/levels';
import { useGameStore } from '../store';
import {
  PIECE_DATA,
  DISTRACTOR_DATA,
  DROP_ZONES,
  BOARD_DIMENSIONS,
  MasjidNabawiGreySilhouette,
} from '../components/mosques';

// Total correct pieces for Level 1 (excluding decorative pieces)
const TOTAL_PIECES = PIECE_DATA.filter(p => !p.isDecorative).length;

// Encouraging messages for correct placement
const CORRECT_MESSAGES = ['Mashallah!', 'Beautiful!', 'Great job!', 'Perfect!', 'Wonderful!', 'SubhanAllah!'];

// Fixed card dimensions for consistent tray appearance
const CARD_WIDTH = 100;
const CARD_HEIGHT = 80;

// Draggable Piece Component - uses new SVG components
function DraggablePiece({ piece, isPlaced, onInfoClick }) {
  const { SVGComponent, name } = piece;

  if (!SVGComponent || isPlaced) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="flex flex-col items-center bg-white rounded-xl shadow-md p-2 cursor-grab active:cursor-grabbing
                  border-2 border-transparent hover:border-islamic-gold-light transition-colors"
      style={{ width: CARD_WIDTH + 16, height: CARD_HEIGHT + 36 }}
      onClick={() => onInfoClick(piece)}
    >
      <div
        className="flex items-center justify-center"
        style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}
      >
        <SVGComponent style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      </div>
      <p className="text-xs text-center text-gray-500 mt-1 truncate w-full px-1">
        {name}
      </p>
    </motion.div>
  );
}

// Distractor Piece Component
function DistractorPieceDisplay({ distractor, isPlaced, onInfoClick }) {
  const { SVGComponent, name } = distractor;

  if (!SVGComponent || isPlaced) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="flex flex-col items-center bg-white rounded-xl shadow-md p-2 cursor-grab active:cursor-grabbing
                  border-2 border-transparent hover:border-amber-300 transition-colors"
      style={{ width: CARD_WIDTH + 16, height: CARD_HEIGHT + 36 }}
      onClick={() => onInfoClick(distractor)}
    >
      <div
        className="flex items-center justify-center"
        style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}
      >
        <SVGComponent style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      </div>
      <p className="text-xs text-center text-gray-500 mt-1 truncate w-full px-1">
        {name}
      </p>
    </motion.div>
  );
}

// Drop Zone Component
function DropZoneDisplay({ zone, isActive, isPlaced, children }) {
  // Scale from board viewBox to percentage
  const scaleX = 100 / BOARD_DIMENSIONS.width;
  const scaleY = 100 / BOARD_DIMENSIONS.height;

  return (
    <div
      style={{
        position: 'absolute',
        left: `${zone.x * scaleX}%`,
        top: `${zone.y * scaleY}%`,
        width: `${zone.width * scaleX}%`,
        height: `${zone.height * scaleY}%`,
      }}
      className={`transition-all duration-200 rounded-lg
        ${isActive && !isPlaced ? 'bg-islamic-green/30 ring-4 ring-islamic-green ring-opacity-70' : ''}
        ${!isPlaced ? 'border-2 border-dashed border-gray-400/40' : ''}`}
    >
      {children}
    </div>
  );
}

// Placed Piece Component (rendered in the drop zone)
function PlacedPiece({ piece }) {
  const { SVGComponent } = piece;
  if (!SVGComponent) return null;

  return (
    <motion.div
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="w-full h-full"
    >
      <SVGComponent style={{ width: '100%', height: '100%' }} />
    </motion.div>
  );
}

// Feedback Message Component
function FeedbackMessage({ message, isSuccess, onComplete }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 1500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.8 }}
      className={`fixed top-1/3 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full shadow-lg z-50
        text-lg font-bold ${isSuccess ? 'bg-islamic-green text-white' : 'bg-amber-100 text-amber-800'}`}
      style={{ fontFamily: "'Fredoka One', sans-serif" }}
    >
      {message}
    </motion.div>
  );
}

// Piece Info Tooltip Component - uses education data
function PieceInfoTooltip({ item, isDistractor, onClose }) {
  if (!item) return null;

  const education = item.education;
  const feedback = item.feedback;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 20 }}
        animate={{ y: 0 }}
        className="bg-white rounded-2xl shadow-xl p-5 max-w-xs w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-bold text-islamic-green">
            {education?.title || item.name}
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {education ? (
          <>
            <p className="text-gray-600 mb-3">{education.message}</p>
            {education.fact && (
              <div className="bg-green-50 border-l-4 border-green-500 p-3">
                <p className="text-sm text-green-800">
                  <span className="font-semibold">Fun Fact:</span> {education.fact}
                </p>
              </div>
            )}
          </>
        ) : isDistractor ? (
          <>
            <p className="text-gray-600 mb-2">{item.description}</p>
            {feedback && (
              <p className="mt-2 text-amber-600 text-sm font-medium bg-amber-50 p-2 rounded">
                {feedback}
              </p>
            )}
          </>
        ) : (
          <p className="text-gray-600">{item.description || 'A piece of the mosque.'}</p>
        )}
      </motion.div>
    </motion.div>
  );
}

// Silhouette with drop zones
function MosqueSilhouette({ dropZones, placedPieceIds, activeDropZone, getPieceById }) {
  return (
    <div className="relative w-full" style={{ paddingBottom: `${(BOARD_DIMENSIONS.height / BOARD_DIMENSIONS.width) * 100}%` }}>
      {/* Grey silhouette background */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.15))' }}
      >
        <MasjidNabawiGreySilhouette className="w-full h-full opacity-40" />
      </div>

      {/* Drop zones overlay */}
      {dropZones.map((zone) => {
        const isPlaced = placedPieceIds.includes(zone.pieceId);
        const piece = getPieceById(zone.pieceId);

        return (
          <DropZoneDisplay
            key={zone.id}
            zone={zone}
            isActive={activeDropZone === zone.id}
            isPlaced={isPlaced}
          >
            {isPlaced && piece && <PlacedPiece piece={piece} />}
          </DropZoneDisplay>
        );
      })}
    </div>
  );
}

// Main Gameplay Screen Component
function GameplayScreen() {
  const { levelId } = useParams();
  const navigate = useNavigate();
  const level = getLevelById(parseInt(levelId));

  // Zustand store
  const {
    currentPuzzle,
    placePiece,
    recordWrongAttempt,
    completeLevel,
    startPuzzle,
  } = useGameStore();

  // Local state
  const [activeId, setActiveId] = useState(null);
  const [activeDropZone, setActiveDropZone] = useState(null);
  const [feedbackMessage, setFeedbackMessage] = useState(null);
  const [showPieceInfo, setShowPieceInfo] = useState(null);

  // Configure sensors for better touch/mouse handling
  // Touch: long press (250ms) to drag, allows quick swipes to scroll
  // Pointer (mouse): small movement to drag
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 250, // Long press to pick up - allows scrolling with quick swipes
        tolerance: 10, // Allow some finger movement during the delay
      },
    })
  );

  // Initialize puzzle on mount
  useEffect(() => {
    if (level) {
      startPuzzle(level.id);
    }
  }, [level?.id, startPuzzle]);

  // All pieces (correct + distractors) - shuffled once on mount
  const allPieces = useMemo(() => {
    if (!level) return [];

    // Get correct pieces (excluding decorative)
    const correctPieces = PIECE_DATA
      .filter(p => !p.isDecorative)
      .map(piece => ({
        ...piece,
        uniqueId: `piece-${piece.id}`,
        isDistractor: false,
      }));

    // Get 3 random distractors
    const shuffledDistractors = [...DISTRACTOR_DATA].sort(() => Math.random() - 0.5);
    const selectedDistractors = shuffledDistractors.slice(0, 3).map(d => ({
      ...d,
      uniqueId: d.id,
      isDistractor: true,
    }));

    // Combine and shuffle
    const allItems = [...correctPieces, ...selectedDistractors];
    return allItems.sort(() => Math.random() - 0.5);
  }, [level?.id]);

  // Placed pieces from store (these are piece IDs, not uniqueIds)
  const placedPieceIds = currentPuzzle.placedPieces;

  // Get piece by ID helper
  const getPieceById = (id) => PIECE_DATA.find(p => p.id === id);

  // Check if level is complete
  useEffect(() => {
    if (placedPieceIds.length === TOTAL_PIECES) {
      // All correct pieces placed - complete the level
      const timer = setTimeout(() => {
        completeLevel(level.id);
        navigate(`/complete/${level.id}`);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [placedPieceIds.length, level?.id, completeLevel, navigate]);

  // Handle drag start
  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  // Handle drag over - check if over a valid drop zone
  const handleDragOver = (event) => {
    const { over } = event;
    if (over) {
      const zone = DROP_ZONES.find(z => z.id === over.id);
      if (zone) {
        setActiveDropZone(over.id);
        return;
      }
    }
    setActiveDropZone(null);
  };

  // Handle drag end
  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);
    setActiveDropZone(null);

    if (!over) return;

    const uniqueId = active.id;
    const dropZoneId = over.id;
    const draggedItem = allPieces.find(p => p.uniqueId === uniqueId);

    if (!draggedItem) return;

    // Check if it's a distractor
    if (draggedItem.isDistractor) {
      recordWrongAttempt();
      setFeedbackMessage({ text: draggedItem.feedback || 'Not quite, try again!', isSuccess: false });
      return;
    }

    // Find the drop zone
    const dropZone = DROP_ZONES.find(z => z.id === dropZoneId);
    if (!dropZone) return;

    // Check if piece matches drop zone
    if (draggedItem.id === dropZone.pieceId && !placedPieceIds.includes(draggedItem.id)) {
      // Correct placement!
      placePiece(draggedItem.id);
      const randomMessage = CORRECT_MESSAGES[Math.floor(Math.random() * CORRECT_MESSAGES.length)];
      setFeedbackMessage({ text: randomMessage, isSuccess: true });
    } else if (draggedItem.id !== dropZone.pieceId) {
      // Wrong drop zone
      recordWrongAttempt();
      setFeedbackMessage({ text: 'Not quite, try again!', isSuccess: false });
    }
  };

  // Handle piece info click
  const handlePieceInfoClick = (item) => {
    setShowPieceInfo(item);
  };

  if (!level) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Level not found</p>
      </div>
    );
  }

  // Get the active item for drag overlay
  const activeItem = activeId ? allPieces.find(p => p.uniqueId === activeId) : null;

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="min-h-screen bg-gradient-to-b from-sky-100 to-amber-50 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-sm shadow-sm">
          <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigate('/levels')}
                className="p-2 rounded-full bg-islamic-green/10 hover:bg-islamic-green/20"
              >
                <ArrowLeft className="w-5 h-5 text-islamic-green" />
              </motion.button>
              <div>
                <h1 className="font-bold text-islamic-green text-sm sm:text-base">
                  {level.name}
                </h1>
                <p className="text-xs text-gray-500">{level.city}, {level.country}</p>
              </div>
            </div>

            {/* Progress */}
            <div className="flex items-center gap-2 bg-islamic-green/10 px-3 py-1.5 rounded-full">
              <span className="text-islamic-green font-bold text-sm">
                {placedPieceIds.length}/{TOTAL_PIECES}
              </span>
              <span className="text-xs text-gray-600">pieces</span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-1 bg-gray-200">
            <motion.div
              className="h-full bg-islamic-green"
              initial={{ width: 0 }}
              animate={{ width: `${(placedPieceIds.length / TOTAL_PIECES) * 100}%` }}
              transition={{ type: 'spring', stiffness: 100 }}
            />
          </div>
        </header>

        {/* Main puzzle area */}
        <main className="flex-grow flex flex-col overflow-hidden">
          {/* Mosque silhouette with drop zones */}
          <div className="flex-grow flex items-center justify-center p-4 overflow-auto">
            <div className="w-full max-w-md">
              <DroppableArea dropZones={DROP_ZONES}>
                <MosqueSilhouette
                  dropZones={DROP_ZONES}
                  placedPieceIds={placedPieceIds}
                  activeDropZone={activeDropZone}
                  getPieceById={getPieceById}
                />
              </DroppableArea>
            </div>
          </div>

          {/* Piece tray */}
          <div className="bg-white/80 backdrop-blur-sm border-t border-gray-200 p-3 sm:p-4">
            <p className="text-center text-xs text-gray-500 mb-2">
              Tap to learn, hold & drag to build!
            </p>
            <div className="overflow-x-auto pb-2">
              <div className="flex gap-3 px-2" style={{ minWidth: 'min-content' }}>
                <AnimatePresence>
                  {allPieces.map((item) => {
                    const isPlaced = !item.isDistractor && placedPieceIds.includes(item.id);
                    if (isPlaced) return null;

                    return (
                      <DraggableItem key={item.uniqueId} id={item.uniqueId}>
                        {item.isDistractor ? (
                          <DistractorPieceDisplay
                            distractor={item}
                            isPlaced={false}
                            onInfoClick={() => handlePieceInfoClick(item)}
                          />
                        ) : (
                          <DraggablePiece
                            piece={item}
                            isPlaced={isPlaced}
                            onInfoClick={() => handlePieceInfoClick(item)}
                          />
                        )}
                      </DraggableItem>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </main>

        {/* Drag overlay - shows the piece being dragged */}
        <DragOverlay>
          {activeItem && activeItem.SVGComponent && (
            <div className="bg-white rounded-xl shadow-2xl p-2 opacity-90">
              <div className="w-28 h-24 flex items-center justify-center">
                <activeItem.SVGComponent style={{ width: '100%', height: '100%' }} />
              </div>
            </div>
          )}
        </DragOverlay>

        {/* Feedback message */}
        <AnimatePresence>
          {feedbackMessage && (
            <FeedbackMessage
              message={feedbackMessage.text}
              isSuccess={feedbackMessage.isSuccess}
              onComplete={() => setFeedbackMessage(null)}
            />
          )}
        </AnimatePresence>

        {/* Piece info tooltip */}
        <AnimatePresence>
          {showPieceInfo && (
            <PieceInfoTooltip
              item={showPieceInfo}
              isDistractor={showPieceInfo.isDistractor}
              onClose={() => setShowPieceInfo(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </DndContext>
  );
}

// Draggable wrapper using @dnd-kit
function DraggableItem({ id, children }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id,
  });

  const style = {
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    zIndex: isDragging ? 100 : 1,
    // touch-action is set to 'none' only while dragging to allow scrolling otherwise
    touchAction: isDragging ? 'none' : 'pan-x',
  };

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}>
      {children}
    </div>
  );
}

// Droppable area wrapper
function DroppableArea({ dropZones, children }) {
  return (
    <div className="relative">
      {children}
      {/* Invisible droppable zones */}
      {dropZones.map((zone) => (
        <DroppableZone key={zone.id} id={zone.id} zone={zone} />
      ))}
    </div>
  );
}

function DroppableZone({ id, zone }) {
  const { setNodeRef } = useDroppable({ id });

  // Scale from board viewBox to percentage
  const scaleX = 100 / BOARD_DIMENSIONS.width;
  const scaleY = 100 / BOARD_DIMENSIONS.height;

  return (
    <div
      ref={setNodeRef}
      style={{
        position: 'absolute',
        left: `${zone.x * scaleX}%`,
        top: `${zone.y * scaleY}%`,
        width: `${zone.width * scaleX}%`,
        height: `${zone.height * scaleY}%`,
      }}
      className="z-10"
    />
  );
}

export default GameplayScreen;
