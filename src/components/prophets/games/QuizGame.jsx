import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Star, ChevronRight, Trophy } from 'lucide-react';

/**
 * QuizGame Component
 * A reusable quiz game for Prophet Stories
 * Supports True/False and Multiple Choice questions
 */

// Confetti particle for celebration
function ConfettiParticle({ delay, color }) {
  const randomX = Math.random() * 100;
  const randomRotation = Math.random() * 360;

  return (
    <motion.div
      initial={{ y: -20, x: `${randomX}vw`, rotate: 0, opacity: 1 }}
      animate={{
        y: '100vh',
        rotate: randomRotation + 360,
        opacity: [1, 1, 0]
      }}
      transition={{
        duration: 2.5 + Math.random(),
        delay,
        ease: 'linear'
      }}
      className="fixed top-0 w-3 h-3 rounded-sm z-50"
      style={{ backgroundColor: color }}
    />
  );
}

// Celebration confetti effect
function Confetti() {
  const colors = ['#10B981', '#F59E0B', '#3B82F6', '#EC4899', '#8B5CF6'];
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    delay: Math.random() * 0.5
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {particles.map(p => (
        <ConfettiParticle key={p.id} delay={p.delay} color={p.color} />
      ))}
    </div>
  );
}

// Progress bar component
function ProgressBar({ current, total }) {
  const percentage = (current / total) * 100;

  return (
    <div className="w-full mb-6">
      <div className="flex justify-between text-sm text-gray-500 mb-2">
        <span>Question {current} of {total}</span>
        <span>{Math.round(percentage)}%</span>
      </div>
      <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-islamic-green to-emerald-400 rounded-full"
        />
      </div>
    </div>
  );
}

// True/False buttons
function TrueFalseButtons({ onAnswer, disabled, selectedAnswer, correctAnswer, showResult }) {
  const getButtonStyle = (value) => {
    if (!showResult) {
      return 'bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-200';
    }

    if (value === correctAnswer) {
      return 'bg-green-100 border-2 border-green-500 text-green-700';
    }

    if (value === selectedAnswer && value !== correctAnswer) {
      return 'bg-red-100 border-2 border-red-400 text-red-700';
    }

    return 'bg-gray-100 border-2 border-gray-200 text-gray-400';
  };

  return (
    <div className="grid grid-cols-2 gap-4">
      {[true, false].map((value) => (
        <motion.button
          key={value.toString()}
          whileHover={!disabled ? { scale: 1.02 } : {}}
          whileTap={!disabled ? { scale: 0.98 } : {}}
          onClick={() => !disabled && onAnswer(value)}
          disabled={disabled}
          className={`
            py-8 rounded-2xl font-bold text-2xl shadow-md transition-colors
            flex flex-col items-center justify-center gap-2
            ${getButtonStyle(value)}
          `}
          style={{ fontFamily: "'Fredoka One', sans-serif" }}
        >
          {value ? (
            <>
              <Check className={`w-10 h-10 ${showResult && value === correctAnswer ? 'text-green-500' : ''}`} />
              TRUE
            </>
          ) : (
            <>
              <X className={`w-10 h-10 ${showResult && value === correctAnswer ? 'text-green-500' : ''}`} />
              FALSE
            </>
          )}

          {/* Result indicator */}
          {showResult && value === correctAnswer && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center"
            >
              <Check className="w-5 h-5 text-white" />
            </motion.div>
          )}
        </motion.button>
      ))}
    </div>
  );
}

// Multiple choice options
function MultipleChoiceOptions({ options, onAnswer, disabled, selectedIndex, correctIndex, showResult }) {
  const getOptionStyle = (index) => {
    if (!showResult) {
      return 'bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-200';
    }

    if (index === correctIndex) {
      return 'bg-green-100 border-2 border-green-500 text-green-700';
    }

    if (index === selectedIndex && index !== correctIndex) {
      return 'bg-red-100 border-2 border-red-400 text-red-700';
    }

    return 'bg-gray-100 border-2 border-gray-200 text-gray-400';
  };

  const optionLabels = ['A', 'B', 'C', 'D'];

  return (
    <div className="space-y-3">
      {options.map((option, index) => (
        <motion.button
          key={index}
          whileHover={!disabled ? { scale: 1.01, x: 5 } : {}}
          whileTap={!disabled ? { scale: 0.99 } : {}}
          onClick={() => !disabled && onAnswer(index)}
          disabled={disabled}
          className={`
            w-full p-4 rounded-xl font-semibold text-left shadow-md transition-colors
            flex items-center gap-3 relative
            ${getOptionStyle(index)}
          `}
        >
          {/* Option label */}
          <span className={`
            w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0
            ${showResult && index === correctIndex
              ? 'bg-green-500 text-white'
              : showResult && index === selectedIndex
                ? 'bg-red-400 text-white'
                : 'bg-islamic-green/10 text-islamic-green'
            }
          `}>
            {optionLabels[index]}
          </span>

          {/* Option text */}
          <span className="flex-1">{option}</span>

          {/* Result icons */}
          {showResult && index === correctIndex && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring' }}
            >
              <Check className="w-6 h-6 text-green-500" />
            </motion.div>
          )}
          {showResult && index === selectedIndex && index !== correctIndex && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring' }}
            >
              <X className="w-6 h-6 text-red-400" />
            </motion.div>
          )}
        </motion.button>
      ))}
    </div>
  );
}

// Explanation card shown after answering
function ExplanationCard({ isCorrect, explanation, onNext, isLastQuestion }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`
        mt-6 p-5 rounded-2xl
        ${isCorrect ? 'bg-green-50 border-2 border-green-200' : 'bg-amber-50 border-2 border-amber-200'}
      `}
    >
      {/* Result header */}
      <div className="flex items-center gap-3 mb-3">
        {isCorrect ? (
          <>
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
              <Check className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-green-700" style={{ fontFamily: "'Fredoka One', sans-serif" }}>
              Correct!
            </span>
          </>
        ) : (
          <>
            <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center">
              <span className="text-xl">🤔</span>
            </div>
            <span className="text-xl font-bold text-amber-700" style={{ fontFamily: "'Fredoka One', sans-serif" }}>
              Not quite!
            </span>
          </>
        )}
      </div>

      {/* Explanation text */}
      <p className="text-gray-700 leading-relaxed mb-4">
        {explanation}
      </p>

      {/* Next button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onNext}
        className="w-full py-3 bg-islamic-green text-white rounded-xl font-bold flex items-center justify-center gap-2"
        style={{ fontFamily: "'Fredoka One', sans-serif" }}
      >
        {isLastQuestion ? 'See Results' : 'Next Question'}
        <ChevronRight className="w-5 h-5" />
      </motion.button>
    </motion.div>
  );
}

// Final results screen
function ResultsScreen({ score, total, stars, onComplete }) {
  const percentage = Math.round((score / total) * 100);

  const getMessage = () => {
    if (stars === 3) return "Amazing! You're a superstar!";
    if (stars === 2) return "Great job! You learned a lot!";
    return "Good try! Keep learning!";
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex-1 flex flex-col items-center justify-center p-6 text-center"
    >
      {/* Trophy */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', delay: 0.2 }}
        className="w-24 h-24 bg-islamic-gold/20 rounded-full flex items-center justify-center mb-6"
      >
        <Trophy className="w-14 h-14 text-islamic-gold" />
      </motion.div>

      {/* Stars */}
      <div className="flex gap-3 mb-4">
        {[1, 2, 3].map((star, index) => (
          <motion.div
            key={star}
            initial={{ scale: 0, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.15, type: 'spring' }}
          >
            <Star
              className={`w-14 h-14 ${
                star <= stars
                  ? 'text-islamic-gold fill-islamic-gold drop-shadow-lg'
                  : 'text-gray-300 fill-gray-200'
              }`}
            />
          </motion.div>
        ))}
      </div>

      {/* Message */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="text-2xl font-bold text-islamic-green mb-2"
        style={{ fontFamily: "'Fredoka One', sans-serif" }}
      >
        {getMessage()}
      </motion.h2>

      {/* Score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-white rounded-2xl shadow-lg p-6 mb-6 w-full max-w-xs"
      >
        <div className="text-4xl font-bold text-islamic-green mb-1" style={{ fontFamily: "'Fredoka One', sans-serif" }}>
          {score}/{total}
        </div>
        <div className="text-gray-500">
          {percentage}% correct
        </div>
      </motion.div>

      {/* Continue button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onComplete(stars)}
        className="px-8 py-4 bg-islamic-green text-white rounded-2xl font-bold text-xl shadow-lg"
        style={{ fontFamily: "'Fredoka One', sans-serif" }}
      >
        Continue
      </motion.button>
    </motion.div>
  );
}

// Main QuizGame component
function QuizGame({
  questions = [],
  onComplete,
  title = "Quiz Time!",
  passingScore = null, // Optional: minimum score needed
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  // Calculate stars based on performance
  const calculateStars = (finalScore) => {
    const percentage = (finalScore / questions.length) * 100;
    if (percentage >= 90) return 3;
    if (percentage >= 60) return 2;
    return 1;
  };

  // Handle answer selection
  const handleAnswer = (answer) => {
    if (showResult) return;

    setSelectedAnswer(answer);
    setShowResult(true);

    // Check if correct
    let isCorrect = false;
    if (currentQuestion.type === 'trueFalse') {
      isCorrect = answer === currentQuestion.answer;
    } else {
      isCorrect = answer === currentQuestion.correctIndex;
    }

    if (isCorrect) {
      setScore(prev => prev + 1);
      // Show confetti for correct answers
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }
  };

  // Handle moving to next question
  const handleNext = () => {
    if (isLastQuestion) {
      setIsFinished(true);
    } else {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  // Check if current answer is correct
  const isCurrentAnswerCorrect = () => {
    if (currentQuestion.type === 'trueFalse') {
      return selectedAnswer === currentQuestion.answer;
    }
    return selectedAnswer === currentQuestion.correctIndex;
  };

  // Show results screen when finished
  if (isFinished) {
    const stars = calculateStars(score);
    return (
      <ResultsScreen
        score={score}
        total={questions.length}
        stars={stars}
        onComplete={onComplete}
      />
    );
  }

  return (
    <div className="flex-1 flex flex-col p-4 max-w-lg mx-auto w-full">
      {/* Confetti effect */}
      <AnimatePresence>
        {showConfetti && <Confetti />}
      </AnimatePresence>

      {/* Progress bar */}
      <ProgressBar current={currentIndex + 1} total={questions.length} />

      {/* Question card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="flex-1"
        >
          {/* Question text */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-6 mb-6"
          >
            <div className="flex items-start gap-3">
              <span className="text-3xl">❓</span>
              <h2
                className="text-xl font-bold text-gray-800 leading-relaxed"
                style={{ fontFamily: "'Nunito', sans-serif" }}
              >
                {currentQuestion.question}
              </h2>
            </div>
          </motion.div>

          {/* Answer options */}
          {currentQuestion.type === 'trueFalse' ? (
            <TrueFalseButtons
              onAnswer={handleAnswer}
              disabled={showResult}
              selectedAnswer={selectedAnswer}
              correctAnswer={currentQuestion.answer}
              showResult={showResult}
            />
          ) : (
            <MultipleChoiceOptions
              options={currentQuestion.options}
              onAnswer={handleAnswer}
              disabled={showResult}
              selectedIndex={selectedAnswer}
              correctIndex={currentQuestion.correctIndex}
              showResult={showResult}
            />
          )}

          {/* Explanation card */}
          <AnimatePresence>
            {showResult && (
              <ExplanationCard
                isCorrect={isCurrentAnswerCorrect()}
                explanation={currentQuestion.explanation}
                onNext={handleNext}
                isLastQuestion={isLastQuestion}
              />
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default QuizGame;
