import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const initialState = {
  // Current level being played (1-5)
  currentLevel: 1,

  // Array of unlocked level IDs
  unlockedLevels: [1],

  // Completed levels with stats: { levelId: { stars: 3, wrongAttempts: 0 } }
  completedLevels: {},

  // Current puzzle state
  currentPuzzle: {
    placedPieces: [], // IDs of correctly placed pieces
    wrongAttempts: 0, // count of wrong drops in current level
  },

  // Architect's Notebook data
  notebook: {
    learnedParts: [], // architectural terms learned (e.g., 'dome', 'minaret')
    factsUnlocked: [], // level IDs whose facts have been unlocked
  },
};

export const useGameStore = create(
  persist(
    (set, get) => ({
      ...initialState,

      // Set the current level
      setCurrentLevel: (level) => set({ currentLevel: level }),

      // Start a new puzzle (reset current puzzle state)
      startPuzzle: (levelId) =>
        set({
          currentLevel: levelId,
          currentPuzzle: {
            placedPieces: [],
            wrongAttempts: 0,
          },
        }),

      // Place a piece correctly
      placePiece: (pieceId) =>
        set((state) => ({
          currentPuzzle: {
            ...state.currentPuzzle,
            placedPieces: [...state.currentPuzzle.placedPieces, pieceId],
          },
        })),

      // Record a wrong attempt
      recordWrongAttempt: () =>
        set((state) => ({
          currentPuzzle: {
            ...state.currentPuzzle,
            wrongAttempts: state.currentPuzzle.wrongAttempts + 1,
          },
        })),

      // Calculate stars based on wrong attempts
      calculateStars: () => {
        const { wrongAttempts } = get().currentPuzzle;
        if (wrongAttempts === 0) return 3;
        if (wrongAttempts <= 2) return 2;
        return 1;
      },

      // Complete a level
      completeLevel: (levelId) =>
        set((state) => {
          const stars = get().calculateStars();
          const nextLevel = levelId + 1;
          const newUnlockedLevels = state.unlockedLevels.includes(nextLevel)
            ? state.unlockedLevels
            : [...state.unlockedLevels, nextLevel];

          // Only update if new completion is better or first time
          const existingCompletion = state.completedLevels[levelId];
          const shouldUpdate =
            !existingCompletion || existingCompletion.stars < stars;

          return {
            unlockedLevels:
              nextLevel <= 5 ? newUnlockedLevels : state.unlockedLevels,
            completedLevels: shouldUpdate
              ? {
                  ...state.completedLevels,
                  [levelId]: {
                    stars,
                    wrongAttempts: state.currentPuzzle.wrongAttempts,
                  },
                }
              : state.completedLevels,
            notebook: {
              ...state.notebook,
              factsUnlocked: state.notebook.factsUnlocked.includes(levelId)
                ? state.notebook.factsUnlocked
                : [...state.notebook.factsUnlocked, levelId],
            },
          };
        }),

      // Learn a new architectural part
      learnPart: (partName) =>
        set((state) => ({
          notebook: {
            ...state.notebook,
            learnedParts: state.notebook.learnedParts.includes(partName)
              ? state.notebook.learnedParts
              : [...state.notebook.learnedParts, partName],
          },
        })),

      // Check if a level is unlocked
      isLevelUnlocked: (levelId) => get().unlockedLevels.includes(levelId),

      // Check if a level is completed
      isLevelCompleted: (levelId) => !!get().completedLevels[levelId],

      // Get stars for a level
      getLevelStars: (levelId) => get().completedLevels[levelId]?.stars || 0,

      // Reset game progress (for testing/debugging)
      resetProgress: () => set(initialState),
    }),
    {
      name: 'mosque-builder-storage',
    }
  )
);
