/**
 * Prophet Stories Data Index
 * Exports all prophet journey data
 */

// Import individual prophet data
import nuhData, {
  nuhMeta,
  nuhActs,
  nuhLevels,
  getLevelById as getNuhLevelById,
  getActByLevelId as getNuhActByLevelId,
  getGamesForLevel as getNuhGamesForLevel,
  getTotalGameCount as getNuhTotalGameCount,
} from './nuh';

// All prophets metadata (for list screen)
export const prophets = [
  {
    id: 'nuh',
    nameEn: 'Nuh',
    nameAr: 'نوح',
    title: 'The Ark Builder',
    description: 'The story of patience, the Ark, and the great flood.',
    unlocked: true,
    totalLevels: 11,
    color: 'from-blue-500 to-blue-700',
    order: 1,
  },
  {
    id: 'ibrahim',
    nameEn: 'Ibrahim',
    nameAr: 'إبراهيم',
    title: 'The Friend of Allah',
    description: 'The story of faith, sacrifice, and building the Kaaba.',
    unlocked: false,
    totalLevels: 10,
    color: 'from-amber-500 to-amber-700',
    order: 2,
  },
  {
    id: 'musa',
    nameEn: 'Musa',
    nameAr: 'موسى',
    title: 'The Speaker to Allah',
    description: 'The story of courage, miracles, and leading a nation.',
    unlocked: false,
    totalLevels: 12,
    color: 'from-emerald-500 to-emerald-700',
    order: 3,
  },
  {
    id: 'yusuf',
    nameEn: 'Yusuf',
    nameAr: 'يوسف',
    title: 'The Truthful One',
    description: 'The most beautiful story of trials and triumph.',
    unlocked: false,
    totalLevels: 8,
    color: 'from-purple-500 to-purple-700',
    order: 4,
  },
  {
    id: 'isa',
    nameEn: 'Isa',
    nameAr: 'عيسى',
    title: 'The Spirit of Allah',
    description: 'The story of miracles, mercy, and a message of peace.',
    unlocked: false,
    totalLevels: 9,
    color: 'from-cyan-500 to-cyan-700',
    order: 5,
  },
  {
    id: 'muhammad',
    nameEn: 'Muhammad',
    nameAr: 'محمد',
    title: 'The Final Messenger',
    description: 'The seal of prophets and mercy to all worlds.',
    unlocked: false,
    comingSoon: true,
    totalLevels: 15,
    color: 'from-islamic-green to-islamic-green-dark',
    order: 6,
  },
];

// Get prophet by ID
export const getProphetById = (prophetId) => {
  return prophets.find((p) => p.id === prophetId);
};

// Get prophet data (levels, acts, etc.) by ID
export const getProphetData = (prophetId) => {
  switch (prophetId) {
    case 'nuh':
      return nuhData;
    // Add other prophets here as they're implemented
    // case 'ibrahim':
    //   return ibrahimData;
    default:
      return null;
  }
};

// Get prophet levels by ID
export const getProphetLevels = (prophetId) => {
  switch (prophetId) {
    case 'nuh':
      return nuhLevels;
    default:
      return [];
  }
};

// Get prophet acts by ID
export const getProphetActs = (prophetId) => {
  switch (prophetId) {
    case 'nuh':
      return nuhActs;
    default:
      return [];
  }
};

// Get specific level for a prophet
export const getLevel = (prophetId, levelId) => {
  switch (prophetId) {
    case 'nuh':
      return getNuhLevelById(levelId);
    default:
      return null;
  }
};

// Get act for a specific level
export const getActForLevel = (prophetId, levelId) => {
  switch (prophetId) {
    case 'nuh':
      return getNuhActByLevelId(levelId);
    default:
      return null;
  }
};

// Get all games for a level
export const getGames = (prophetId, levelId) => {
  switch (prophetId) {
    case 'nuh':
      return getNuhGamesForLevel(levelId);
    default:
      return [];
  }
};

// Get specific game from a level
export const getGame = (prophetId, levelId, gameId) => {
  const games = getGames(prophetId, levelId);
  return games.find((g) => g.id === gameId) || null;
};

// Export individual prophet modules
export { nuhData, nuhMeta, nuhActs, nuhLevels };

// Default export with all data
export default {
  prophets,
  getProphetById,
  getProphetData,
  getProphetLevels,
  getProphetActs,
  getLevel,
  getActForLevel,
  getGames,
  getGame,
};
