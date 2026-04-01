import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getProphetLevels, getGames } from '../data/prophets';

/**
 * Prophet Stories Progress Store
 * Manages progress, unlocks, and collected items for all prophet journeys
 */

const initialState = {
  // Which prophets are unlocked
  unlockedProphets: ['nuh'],

  // Progress for each prophet
  prophetProgress: {
    nuh: {
      currentLevel: 1,
      completedLevels: [],
      levelProgress: {
        // Structure: { [levelId]: { completedGames: [], currentGame: 0, stars: 0 } }
      },
      collectedItems: [], // { id, type, name, earnedAt }
      totalStars: 0,
    },
  },
};

export const useProphetsStore = create(
  persist(
    (set, get) => ({
      ...initialState,

      // ==================== GETTERS ====================

      // Get progress for a specific prophet
      getProphetProgress: (prophetId) => {
        return get().prophetProgress[prophetId] || null;
      },

      // Check if a prophet is unlocked
      isProphetUnlocked: (prophetId) => {
        return get().unlockedProphets.includes(prophetId);
      },

      // Check if a level is unlocked
      isLevelUnlocked: (prophetId, levelId) => {
        const progress = get().prophetProgress[prophetId];
        if (!progress) return false;
        return levelId <= progress.currentLevel;
      },

      // Check if a level is completed
      isLevelCompleted: (prophetId, levelId) => {
        const progress = get().prophetProgress[prophetId];
        if (!progress) return false;
        return progress.completedLevels.includes(levelId);
      },

      // Get level progress (completed games, current game, stars)
      getLevelProgress: (prophetId, levelId) => {
        const progress = get().prophetProgress[prophetId];
        if (!progress) return null;
        return progress.levelProgress[levelId] || {
          completedGames: [],
          currentGame: 0,
          stars: 0,
        };
      },

      // Check if a specific game is completed
      isGameCompleted: (prophetId, levelId, gameId) => {
        const levelProgress = get().getLevelProgress(prophetId, levelId);
        return levelProgress.completedGames.includes(gameId);
      },

      // Get the current game index for a level
      getCurrentGame: (prophetId, levelId) => {
        const levelProgress = get().getLevelProgress(prophetId, levelId);
        return levelProgress.currentGame;
      },

      // Get total stars for a prophet
      getTotalStars: (prophetId) => {
        const progress = get().prophetProgress[prophetId];
        return progress ? progress.totalStars : 0;
      },

      // Get collected items for a prophet
      getCollectedItems: (prophetId) => {
        const progress = get().prophetProgress[prophetId];
        return progress ? progress.collectedItems : [];
      },

      // ==================== ACTIONS ====================

      // Complete a mini-game within a level
      completeGame: (prophetId, levelId, gameId, stars = 3) => {
        set((state) => {
          const progress = state.prophetProgress[prophetId];
          if (!progress) return state;

          // Deep clone the progress
          const newProgress = {
            ...progress,
            levelProgress: { ...progress.levelProgress },
          };

          // Initialize level progress if needed
          if (!newProgress.levelProgress[levelId]) {
            newProgress.levelProgress[levelId] = {
              completedGames: [],
              currentGame: 0,
              stars: 0,
            };
          }

          const levelProg = { ...newProgress.levelProgress[levelId] };

          // Only add if not already completed
          if (!levelProg.completedGames.includes(gameId)) {
            levelProg.completedGames = [...levelProg.completedGames, gameId];
            levelProg.stars += stars;
            levelProg.currentGame = levelProg.completedGames.length;
            newProgress.totalStars += stars;
          }

          newProgress.levelProgress[levelId] = levelProg;

          return {
            prophetProgress: {
              ...state.prophetProgress,
              [prophetId]: newProgress,
            },
          };
        });
      },

      // Complete a level (called when all games in level are done)
      completeLevel: (prophetId, levelId) => {
        set((state) => {
          const progress = state.prophetProgress[prophetId];
          if (!progress) return state;

          const newProgress = { ...progress };

          // Add to completed levels if not already there
          if (!newProgress.completedLevels.includes(levelId)) {
            newProgress.completedLevels = [...newProgress.completedLevels, levelId];
          }

          // Automatically unlock next level
          const levels = getProphetLevels(prophetId);
          const maxLevel = levels.length;
          if (levelId >= newProgress.currentLevel && levelId < maxLevel) {
            newProgress.currentLevel = levelId + 1;
          }

          return {
            prophetProgress: {
              ...state.prophetProgress,
              [prophetId]: newProgress,
            },
          };
        });
      },

      // Explicitly unlock the next level
      unlockNextLevel: (prophetId) => {
        set((state) => {
          const progress = state.prophetProgress[prophetId];
          if (!progress) return state;

          const levels = getProphetLevels(prophetId);
          const maxLevel = levels.length;

          if (progress.currentLevel < maxLevel) {
            return {
              prophetProgress: {
                ...state.prophetProgress,
                [prophetId]: {
                  ...progress,
                  currentLevel: progress.currentLevel + 1,
                },
              },
            };
          }

          return state;
        });
      },

      // Unlock a new prophet
      unlockProphet: (prophetId) => {
        set((state) => {
          if (state.unlockedProphets.includes(prophetId)) {
            return state;
          }

          return {
            unlockedProphets: [...state.unlockedProphets, prophetId],
            prophetProgress: {
              ...state.prophetProgress,
              [prophetId]: {
                currentLevel: 1,
                completedLevels: [],
                levelProgress: {},
                collectedItems: [],
                totalStars: 0,
              },
            },
          };
        });
      },

      // Add a collected item (badge, card, etc.)
      addCollectedItem: (prophetId, item) => {
        set((state) => {
          const progress = state.prophetProgress[prophetId];
          if (!progress) return state;

          // Check if item already collected
          if (progress.collectedItems.some((i) => i.id === item.id)) {
            return state;
          }

          const newItem = {
            ...item,
            earnedAt: new Date().toISOString(),
          };

          return {
            prophetProgress: {
              ...state.prophetProgress,
              [prophetId]: {
                ...progress,
                collectedItems: [...progress.collectedItems, newItem],
              },
            },
          };
        });
      },

      // Set the current game for a level (for navigation/resuming)
      setCurrentGame: (prophetId, levelId, gameIndex) => {
        set((state) => {
          const progress = state.prophetProgress[prophetId];
          if (!progress) return state;

          const newProgress = {
            ...progress,
            levelProgress: { ...progress.levelProgress },
          };

          if (!newProgress.levelProgress[levelId]) {
            newProgress.levelProgress[levelId] = {
              completedGames: [],
              currentGame: gameIndex,
              stars: 0,
            };
          } else {
            newProgress.levelProgress[levelId] = {
              ...newProgress.levelProgress[levelId],
              currentGame: gameIndex,
            };
          }

          return {
            prophetProgress: {
              ...state.prophetProgress,
              [prophetId]: newProgress,
            },
          };
        });
      },

      // ==================== UTILITY ACTIONS ====================

      // Reset progress for a specific prophet
      resetProphetProgress: (prophetId) => {
        set((state) => ({
          prophetProgress: {
            ...state.prophetProgress,
            [prophetId]: {
              currentLevel: 1,
              completedLevels: [],
              levelProgress: {},
              collectedItems: [],
              totalStars: 0,
            },
          },
        }));
      },

      // Reset all progress (for testing/debug)
      resetAllProgress: () => {
        set(initialState);
      },

      // Check if all games in a level are complete
      areAllGamesComplete: (prophetId, levelId) => {
        const levelProgress = get().getLevelProgress(prophetId, levelId);
        const games = getGames(prophetId, levelId);
        return levelProgress.completedGames.length >= games.length;
      },

      // Get completion percentage for a prophet
      getCompletionPercentage: (prophetId) => {
        const progress = get().prophetProgress[prophetId];
        if (!progress) return 0;

        const levels = getProphetLevels(prophetId);
        if (levels.length === 0) return 0;

        return Math.round((progress.completedLevels.length / levels.length) * 100);
      },
    }),
    {
      name: 'prophets-storage',
      version: 1,
    }
  )
);

// For backwards compatibility with existing code that imports from here
// (These should eventually be removed once all imports use data/prophets)
export { nuhLevels, nuhActs } from '../data/prophets/nuh';
