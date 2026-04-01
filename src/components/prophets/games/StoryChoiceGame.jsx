import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Heart, MessageCircle, Sparkles } from 'lucide-react';

// Import panel images
import panel1Image from '../../../assets/game_images/level_1_game_1_panel_1.png';
import panel2Image from '../../../assets/game_images/level_1_game_1_panel_2.png';
import panel3Image from '../../../assets/game_images/level_1_game_1_panel_3.png';
import panel4Image from '../../../assets/game_images/level_1_game_1_panel_4.png';

/**
 * StoryChoiceGame Component
 * A narrative-driven game with story panels and meaningful choices
 * Supports multiple formats: panels+choice, sabr meter events, dialogue scenes
 */

// Background gradient themes for different scenes
const backgroundThemes = {
  'dawn-village': 'from-amber-200 via-orange-100 to-sky-200',
  'village-idols': 'from-gray-400 via-stone-300 to-amber-200',
  'divine-light': 'from-yellow-100 via-amber-50 to-white',
  'choice-question': 'from-amber-100 via-yellow-50 to-sky-100',
  'marketplace': 'from-amber-100 via-orange-50 to-yellow-100',
  'gathering': 'from-stone-200 via-amber-100 to-orange-100',
  'street': 'from-amber-200 via-yellow-100 to-stone-100',
  'home': 'from-amber-100 via-orange-50 to-yellow-50',
  'storm-ark-mountain': 'from-slate-600 via-indigo-500 to-slate-700',
  'mockery-market': 'from-amber-200 via-orange-100 to-red-100',
  'mockery-chief': 'from-stone-300 via-amber-200 to-orange-100',
  'mockery-children': 'from-amber-100 via-yellow-100 to-orange-100',
  'mockery-family': 'from-amber-50 via-orange-50 to-yellow-50',
  default: 'from-sky-100 via-amber-50 to-white',
};

// Background images for scenes (maps background key to imported image)
const backgroundImages = {
  'dawn-village': panel1Image,
  'village-idols': panel2Image,
  'divine-light': panel3Image,
  'choice-question': panel4Image,
};

// Typing animation component
function TypeWriter({ text, onComplete, speed = 30 }) {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayedText('');
    setIsComplete(false);
    let index = 0;

    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        setIsComplete(true);
        clearInterval(timer);
        onComplete?.();
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed, onComplete]);

  // Allow skipping to full text on tap
  const handleSkip = () => {
    if (!isComplete) {
      setDisplayedText(text);
      setIsComplete(true);
      onComplete?.();
    }
  };

  return (
    <div onClick={handleSkip} className="cursor-pointer">
      <span>{displayedText}</span>
      {!isComplete && (
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="inline-block w-2 h-5 bg-islamic-green ml-1 align-middle"
        />
      )}
    </div>
  );
}

// Sabr (Patience) Meter component
function SabrMeter({ current, target }) {
  const hearts = Array.from({ length: target }, (_, i) => i < current);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg"
    >
      <span className="text-sm font-semibold text-islamic-green">Patience:</span>
      <div className="flex gap-1">
        {hearts.map((filled, index) => (
          <motion.div
            key={index}
            initial={filled ? { scale: 0 } : {}}
            animate={filled ? { scale: 1 } : {}}
            transition={{ type: 'spring', delay: 0.1 }}
          >
            <Heart
              className={`w-6 h-6 ${
                filled
                  ? 'text-islamic-green fill-islamic-green'
                  : 'text-gray-300'
              }`}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// Speaker bubble for dialogue scenes
function DialogueBubble({ speaker, text, isActive }) {
  const getSpeakerStyle = () => {
    switch (speaker) {
      case 'nuh':
        return {
          bg: 'bg-islamic-green/10',
          border: 'border-islamic-green',
          icon: '👳',
          name: 'Nuh ﷺ',
          align: 'items-start',
        };
      case 'son':
        return {
          bg: 'bg-red-50',
          border: 'border-red-300',
          icon: '🧒',
          name: "Nuh's Son",
          align: 'items-end',
        };
      case 'narrator':
      default:
        return {
          bg: 'bg-amber-50',
          border: 'border-amber-300',
          icon: '📖',
          name: 'Narrator',
          align: 'items-center',
        };
    }
  };

  const style = getSpeakerStyle();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: isActive ? 1 : 0.5, y: 0, scale: 1 }}
      className={`flex flex-col ${style.align} w-full`}
    >
      {speaker !== 'narrator' && (
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xl">{style.icon}</span>
          <span className="text-sm font-semibold text-gray-600">{style.name}</span>
        </div>
      )}
      <div
        className={`
          ${style.bg} ${style.border} border-2 rounded-2xl p-4
          ${speaker === 'narrator' ? 'max-w-full text-center italic' : 'max-w-[85%]'}
        `}
      >
        {isActive ? (
          <TypeWriter text={text} speed={25} />
        ) : (
          <p>{text}</p>
        )}
      </div>
    </motion.div>
  );
}

// Story panel with text
function StoryPanel({ text, background, isActive, onTap, showTapHint, currentIndex, totalPanels }) {
  const bgClass = backgroundThemes[background] || backgroundThemes.default;
  const bgImage = backgroundImages[background];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onTap}
      className={`
        absolute inset-0 flex flex-col
        bg-gradient-to-b ${bgClass}
        cursor-pointer
      `}
    >
      {/* Image area */}
      {bgImage && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex-1 flex items-center justify-center p-4 pt-2 pb-2"
        >
          <img
            src={bgImage}
            alt=""
            className="max-w-full max-h-full object-contain rounded-2xl shadow-lg"
            style={{
              maxHeight: 'calc(100vh - 300px)', // Leave space for header and text card
            }}
          />
        </motion.div>
      )}

      {/* Decorative elements (only show if no image) */}
      {!bgImage && (
        <div className="flex-1 relative overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              y: [0, -10, 0],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-10 right-10 w-20 h-20 bg-white/30 rounded-full blur-xl"
          />
          <motion.div
            animate={{
              y: [0, 10, 0],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute top-1/3 left-10 w-16 h-16 bg-islamic-gold/20 rounded-full blur-lg"
          />
        </div>
      )}

      {/* Text card - centered with max-width for large screens */}
      <div className="px-4 pb-6 md:pb-8 flex justify-center">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="w-full max-w-2xl p-5 md:p-6 bg-gradient-to-br from-white to-amber-50/80 backdrop-blur-md rounded-2xl shadow-xl border border-amber-100/50"
        >
          <div className="text-lg md:text-xl text-gray-800 leading-relaxed" style={{ fontFamily: "'Nunito', sans-serif" }}>
            {isActive ? (
              <TypeWriter text={text} speed={30} />
            ) : (
              text
            )}
          </div>

          {/* Bottom row: Progress dots and tap hint */}
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-amber-100/50">
            {/* Progress dots */}
            <div className="flex gap-1.5">
              {Array.from({ length: totalPanels }, (_, idx) => (
                <div
                  key={idx}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    idx < currentIndex
                      ? 'bg-islamic-green'
                      : idx === currentIndex
                        ? 'bg-islamic-green w-4'
                        : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            {/* Tap to continue hint */}
            {showTapHint && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-1 text-islamic-green"
              >
                <span className="text-sm font-medium">Tap to continue</span>
                <motion.div
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <ChevronRight className="w-4 h-4" />
                </motion.div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

// Choice buttons component
function ChoiceButtons({ choices, onSelect, disabled }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-3"
    >
      {choices.map((choice, index) => (
        <motion.button
          key={choice.id || index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 * index }}
          whileHover={!disabled ? { scale: 1.02 } : {}}
          whileTap={!disabled ? { scale: 0.98 } : {}}
          onClick={() => !disabled && onSelect(choice, index)}
          disabled={disabled}
          className={`
            w-full p-4 rounded-xl text-left font-semibold
            bg-gradient-to-br from-white to-gray-50 shadow-lg border border-gray-200
            hover:border-islamic-green hover:from-islamic-green/5 hover:to-white
            transition-all flex items-center gap-3
            ${disabled ? 'opacity-50' : ''}
          `}
        >
          <span className="w-9 h-9 rounded-full bg-islamic-green/10 flex items-center justify-center text-islamic-green font-bold flex-shrink-0">
            {String.fromCharCode(65 + index)}
          </span>
          <span className="flex-1" style={{ fontFamily: "'Nunito', sans-serif" }}>{choice.label}</span>
        </motion.button>
      ))}
    </motion.div>
  );
}

// Response/Consequence panel
function ResponsePanel({ response, isCorrect, isSabr, onContinue }) {
  const bgColor = isSabr !== undefined
    ? (isSabr ? 'bg-green-50 border-green-300' : 'bg-amber-50 border-amber-300')
    : 'bg-sky-50 border-sky-300';

  const icon = isSabr !== undefined
    ? (isSabr ? '💚' : '🤔')
    : (isCorrect ? '✨' : '💭');

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`m-4 p-5 rounded-2xl border-2 ${bgColor}`}
    >
      <div className="flex items-start gap-3">
        <span className="text-3xl">{icon}</span>
        <div className="flex-1">
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            {response}
          </p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onContinue}
            className="w-full py-3 bg-islamic-green text-white rounded-xl font-bold flex items-center justify-center gap-2"
          >
            Continue
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

// Quranic verse display
function QuranicVerse({ ayah }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="m-4 p-5 bg-islamic-green/5 rounded-2xl border-2 border-islamic-green/20"
    >
      <p className="text-2xl text-center text-islamic-green mb-3 leading-relaxed" dir="rtl">
        {ayah.arabic}
      </p>
      <p className="text-center text-gray-600 italic mb-2">
        "{ayah.translation}"
      </p>
      <p className="text-center text-sm text-islamic-green font-semibold">
        {ayah.reference}
      </p>
    </motion.div>
  );
}

// Final reflection/lesson panel
function ReflectionPanel({ reflection, lesson, onComplete }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-1 flex flex-col justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-3xl shadow-xl p-6 text-center"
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
          className="text-2xl font-bold text-islamic-green mb-4"
          style={{ fontFamily: "'Fredoka One', sans-serif" }}
        >
          What We Learned
        </h2>

        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          {reflection || lesson}
        </p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onComplete}
          className="w-full py-4 bg-islamic-green text-white rounded-xl font-bold text-lg"
          style={{ fontFamily: "'Fredoka One', sans-serif" }}
        >
          Continue
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

// Main StoryChoiceGame component
function StoryChoiceGame({
  config,
  onComplete,
  lesson,
}) {
  // Determine game mode based on config
  const gameMode = config.dialogue ? 'dialogue'
    : config.events ? 'sabr'
    : config.villagers ? 'villagers'
    : 'panels';

  // State management
  const [phase, setPhase] = useState('story'); // story, choice, response, reflection
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [sabrCount, setSabrCount] = useState(0);
  const [choicesMade, setChoicesMade] = useState([]);
  const [showTapHint, setShowTapHint] = useState(false);

  // Get current content based on mode
  const getCurrentContent = useCallback(() => {
    switch (gameMode) {
      case 'dialogue':
        return {
          items: config.dialogue || [],
          hasChoice: !!config.question,
          choice: config.question ? {
            question: config.question,
            options: config.options,
          } : null,
          reflection: config.options?.[0]?.response, // Will be set after choice
        };
      case 'sabr':
        return {
          items: config.events || [],
          hasSabrMeter: true,
          target: config.sabrMeterTarget || 4,
          conclusion: config.conclusion,
        };
      case 'villagers':
        return {
          items: config.villagers || [],
          intro: config.intro,
          conclusion: config.conclusion,
        };
      case 'panels':
      default:
        return {
          items: config.panels || [],
          hasChoice: !!config.choice,
          choice: config.choice,
          reflection: config.choice?.reflection,
        };
    }
  }, [gameMode, config]);

  const content = getCurrentContent();
  const currentItem = content.items[currentIndex];
  const isLastItem = currentIndex >= content.items.length - 1;

  // Show tap hint after delay
  useEffect(() => {
    if (phase === 'story') {
      const timer = setTimeout(() => setShowTapHint(true), 2000);
      return () => clearTimeout(timer);
    }
    setShowTapHint(false);
  }, [phase, currentIndex]);

  // Handle tap to advance story
  const handleTap = () => {
    if (phase !== 'story') return;

    if (isLastItem) {
      // Move to choice or reflection
      if (gameMode === 'sabr' && currentItem?.responses) {
        setPhase('choice');
      } else if (gameMode === 'dialogue' && content.hasChoice) {
        setPhase('choice');
      } else if (gameMode === 'panels' && content.hasChoice) {
        setPhase('choice');
      } else {
        setPhase('reflection');
      }
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  };

  // Handle advancing in sabr mode (after each event)
  const handleSabrAdvance = () => {
    if (gameMode === 'sabr' && currentItem?.responses) {
      setPhase('choice');
    } else {
      handleTap();
    }
  };

  // Handle choice selection
  const handleChoice = (choice, index) => {
    setSelectedChoice(choice);
    setChoicesMade(prev => [...prev, { choice, index }]);

    // Handle sabr meter
    if (gameMode === 'sabr' && choice.isSabr) {
      setSabrCount(prev => prev + 1);
    }

    setPhase('response');
  };

  // Handle continue after response
  const handleContinueAfterResponse = () => {
    if (gameMode === 'sabr') {
      // Move to next event or conclusion
      if (currentIndex < content.items.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setSelectedChoice(null);
        setPhase('story');
      } else {
        setPhase('reflection');
      }
    } else if (gameMode === 'dialogue') {
      setPhase('reflection');
    } else {
      // Standard panels mode
      setPhase('reflection');
    }
  };

  // Handle game completion
  const handleComplete = () => {
    // Calculate stars based on performance
    let stars = 3;
    if (gameMode === 'sabr') {
      const percentage = sabrCount / content.target;
      stars = percentage >= 0.75 ? 3 : percentage >= 0.5 ? 2 : 1;
    }

    onComplete?.(stars);
  };

  // Get background for current scene
  const getBackground = () => {
    if (gameMode === 'sabr') {
      return currentItem?.image || currentItem?.scene || 'default';
    }
    if (gameMode === 'dialogue') {
      return config.scene || 'storm-ark-mountain';
    }
    return currentItem?.background || 'default';
  };

  const bgClass = backgroundThemes[getBackground()] || backgroundThemes.default;

  return (
    <div className={`flex-1 flex flex-col relative bg-gradient-to-b ${bgClass} overflow-hidden`}>
      {/* Sabr meter (if applicable) */}
      {gameMode === 'sabr' && content.hasSabrMeter && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20">
          <SabrMeter current={sabrCount} target={content.target} />
        </div>
      )}

      {/* Main content area */}
      <AnimatePresence mode="wait">
        {/* Story phase */}
        {phase === 'story' && (
          <motion.div
            key={`story-${currentIndex}`}
            className="flex-1 flex flex-col"
          >
            {gameMode === 'dialogue' ? (
              // Dialogue mode
              <div
                className="flex-1 flex flex-col justify-end p-4 space-y-3 pb-20"
                onClick={handleTap}
              >
                {content.items.slice(0, currentIndex + 1).map((item, idx) => (
                  <DialogueBubble
                    key={idx}
                    speaker={item.speaker}
                    text={item.text}
                    isActive={idx === currentIndex}
                  />
                ))}

                {showTapHint && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center text-white/80 text-sm mt-4"
                  >
                    Tap to continue
                  </motion.div>
                )}
              </div>
            ) : gameMode === 'sabr' ? (
              // Sabr events mode
              <div
                className="flex-1 flex flex-col justify-end"
                onClick={handleSabrAdvance}
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="m-4 p-5 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl"
                >
                  {/* Scene indicator */}
                  <div className="flex items-center gap-2 mb-3">
                    <MessageCircle className="w-5 h-5 text-islamic-green" />
                    <span className="text-sm font-semibold text-islamic-green capitalize">
                      {currentItem?.scene}
                    </span>
                  </div>

                  {/* Mockery text */}
                  <p className="text-lg text-gray-800 leading-relaxed italic">
                    {currentItem?.mockery}
                  </p>

                  {showTapHint && !currentItem?.responses && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-sm text-islamic-green mt-3 text-center"
                    >
                      Tap to continue
                    </motion.p>
                  )}
                </motion.div>
              </div>
            ) : (
              // Standard panels mode
              <StoryPanel
                text={currentItem?.text || ''}
                background={currentItem?.background}
                isActive={true}
                onTap={handleTap}
                showTapHint={showTapHint}
                currentIndex={currentIndex}
                totalPanels={content.items.length}
              />
            )}
          </motion.div>
        )}

        {/* Choice phase */}
        {phase === 'choice' && (
          <motion.div
            key="choice"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col bg-gradient-to-b from-amber-100 via-yellow-50 to-sky-100"
          >
            {/* Image area for choice panel - flex-1 to take available space and center image */}
            {gameMode === 'panels' && backgroundImages['choice-question'] && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="flex-1 flex items-center justify-center p-4 pt-2 pb-2"
              >
                <img
                  src={backgroundImages['choice-question']}
                  alt=""
                  className="max-w-full max-h-full object-contain rounded-2xl shadow-lg"
                  style={{
                    maxHeight: 'calc(100vh - 400px)', // Leave space for question and choices
                  }}
                />
              </motion.div>
            )}

            {/* Question and choices container */}
            <div className="px-4 pb-6 md:pb-8">
              <div className="max-w-2xl mx-auto w-full">
                {/* Question card */}
                <motion.div
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="p-5 md:p-6 bg-gradient-to-br from-white to-amber-50/80 backdrop-blur-md rounded-2xl shadow-xl border border-amber-100/50 mb-4"
                >
                  <p className="text-lg md:text-xl font-semibold text-gray-800 text-center" style={{ fontFamily: "'Nunito', sans-serif" }}>
                    {gameMode === 'sabr'
                      ? "What should Nuh do?"
                      : gameMode === 'dialogue'
                        ? content.choice?.question
                        : content.choice?.question
                    }
                  </p>
                </motion.div>

                {/* Choice buttons */}
                <ChoiceButtons
                  choices={
                    gameMode === 'sabr'
                      ? currentItem?.responses || []
                      : content.choice?.options || []
                  }
                  onSelect={handleChoice}
                  disabled={!!selectedChoice}
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* Response phase */}
        {phase === 'response' && selectedChoice && (
          <motion.div
            key="response"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col justify-end"
          >
            <ResponsePanel
              response={selectedChoice.consequence || selectedChoice.response}
              isCorrect={selectedChoice.isCorrect}
              isSabr={selectedChoice.isSabr}
              onContinue={handleContinueAfterResponse}
            />
          </motion.div>
        )}

        {/* Reflection phase */}
        {phase === 'reflection' && (
          <motion.div
            key="reflection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col"
          >
            {/* Show Quranic verse if available */}
            {config.quranicAyah && (
              <QuranicVerse ayah={config.quranicAyah} />
            )}

            <ReflectionPanel
              reflection={content.reflection || content.conclusion || lesson}
              lesson={lesson}
              onComplete={handleComplete}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default StoryChoiceGame;
