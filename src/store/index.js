// Mosque Builder store
export { useGameStore } from './gameStore';

// Prophet Stories store
export { useProphetsStore } from './prophetsStore';

// Re-export level data for backwards compatibility
// Prefer importing from 'data/prophets' directly
export { nuhLevels, nuhActs } from './prophetsStore';
