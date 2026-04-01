import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Lock, Construction } from 'lucide-react';

// Placeholder prophet data
const prophets = [
  {
    id: 'nuh',
    nameEn: 'Nuh',
    nameAr: 'نوح',
    title: 'The Ark Builder',
    unlocked: true,
    progress: { current: 0, total: 11 },
    color: 'from-blue-500 to-blue-700',
  },
  {
    id: 'ibrahim',
    nameEn: 'Ibrahim',
    nameAr: 'إبراهيم',
    title: 'The Friend of Allah',
    unlocked: false,
    progress: { current: 0, total: 10 },
    color: 'from-amber-500 to-amber-700',
  },
  {
    id: 'musa',
    nameEn: 'Musa',
    nameAr: 'موسى',
    title: 'The Speaker to Allah',
    unlocked: false,
    progress: { current: 0, total: 12 },
    color: 'from-emerald-500 to-emerald-700',
  },
  {
    id: 'yusuf',
    nameEn: 'Yusuf',
    nameAr: 'يوسف',
    title: 'The Truthful One',
    unlocked: false,
    progress: { current: 0, total: 8 },
    color: 'from-purple-500 to-purple-700',
  },
  {
    id: 'isa',
    nameEn: 'Isa',
    nameAr: 'عيسى',
    title: 'The Spirit of Allah',
    unlocked: false,
    progress: { current: 0, total: 9 },
    color: 'from-cyan-500 to-cyan-700',
  },
  {
    id: 'muhammad',
    nameEn: 'Muhammad',
    nameAr: 'محمد',
    title: 'The Final Messenger',
    unlocked: false,
    comingSoon: true,
    progress: { current: 0, total: 15 },
    color: 'from-islamic-green to-islamic-green-dark',
  },
];

function ProphetCard({ prophet, onClick }) {
  const isClickable = prophet.unlocked && !prophet.comingSoon;

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={isClickable ? { scale: 1.03, y: -3 } : {}}
      whileTap={isClickable ? { scale: 0.98 } : {}}
      onClick={isClickable ? onClick : undefined}
      disabled={!isClickable}
      className={`
        relative w-full rounded-2xl p-4 sm:p-5
        border-2 overflow-hidden
        transition-all duration-300
        ${isClickable
          ? 'cursor-pointer border-white/30 shadow-lg hover:shadow-xl'
          : 'cursor-not-allowed border-gray-300'
        }
        ${prophet.unlocked
          ? `bg-gradient-to-br ${prophet.color}`
          : 'bg-gradient-to-br from-gray-300 to-gray-400'
        }
      `}
    >
      {/* Lock overlay for locked prophets */}
      {!prophet.unlocked && (
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center z-10">
          <div className="bg-white/90 rounded-full p-3">
            <Lock className="w-6 h-6 text-gray-600" />
          </div>
        </div>
      )}

      {/* Coming soon badge */}
      {prophet.comingSoon && (
        <div className="absolute top-2 right-2 bg-islamic-gold text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 z-20">
          <Construction className="w-3 h-3" />
          Soon
        </div>
      )}

      {/* Card content */}
      <div className={`relative ${!prophet.unlocked ? 'opacity-50' : ''}`}>
        {/* Prophet silhouette placeholder */}
        <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3 bg-white/20 rounded-full flex items-center justify-center">
          <span className="text-3xl sm:text-4xl text-white/80">
            {prophet.nameEn.charAt(0)}
          </span>
        </div>

        {/* Names */}
        <div className="text-center mb-2">
          <h3
            className="text-xl sm:text-2xl font-bold text-white drop-shadow"
            style={{ fontFamily: "'Fredoka One', sans-serif" }}
          >
            {prophet.nameEn}
          </h3>
          <p
            className="text-lg text-white/90 font-arabic"
            style={{ fontFamily: "'Amiri', serif" }}
          >
            {prophet.nameAr}
          </p>
        </div>

        {/* Title */}
        <p
          className="text-sm text-white/80 text-center mb-3"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          {prophet.title}
        </p>

        {/* Progress bar (only for unlocked) */}
        {prophet.unlocked && !prophet.comingSoon && (
          <div className="mt-2">
            <div className="flex justify-between text-xs text-white/70 mb-1">
              <span>Progress</span>
              <span>{prophet.progress.current}/{prophet.progress.total} levels</span>
            </div>
            <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width: `${(prophet.progress.current / prophet.progress.total) * 100}%`
                }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="h-full bg-white rounded-full"
              />
            </div>
          </div>
        )}
      </div>
    </motion.button>
  );
}

function ProphetsListScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-100 via-orange-50 to-amber-50">
      {/* Header - consistent with other screens */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-30 bg-white/80 backdrop-blur-md shadow-sm"
      >
        <div className="max-w-4xl mx-auto px-4 py-3 sm:py-4 flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate('/')}
            className="p-2 rounded-full bg-islamic-green/10 hover:bg-islamic-green/20 transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-islamic-green" />
          </motion.button>
          <div>
            <h1
              className="text-2xl sm:text-3xl font-bold text-islamic-green"
              style={{ fontFamily: "'Fredoka One', sans-serif" }}
            >
              Prophet Stories
            </h1>
            <p className="text-sm text-gray-500">
              Choose a prophet to begin their journey
            </p>
          </div>
        </div>
      </motion.header>

      {/* Prophet cards grid */}
      <main className="px-4 pt-6 pb-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-3xl mx-auto"
        >
          {prophets.map((prophet, index) => (
            <motion.div
              key={prophet.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <ProphetCard
                prophet={prophet}
                onClick={() => navigate(`/prophet/${prophet.id}`)}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Info text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-sm text-islamic-green-light/70 mt-8 max-w-md mx-auto"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          Complete a prophet's journey to unlock the next one.
          Each story teaches valuable lessons through fun games!
        </motion.p>
      </main>

      {/* Bottom decorative border */}
      <div className="fixed bottom-0 left-0 w-full h-2 bg-gradient-to-r from-islamic-green via-islamic-gold to-islamic-green" />
    </div>
  );
}

export default ProphetsListScreen;
