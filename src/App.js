import { Routes, Route } from 'react-router-dom';
import {
  GameModeScreen,
  HomeScreen,
  LevelSelectScreen,
  IntroScreen,
  GameplayScreen,
  CompletionScreen,
  NotebookScreen,
  ProphetsListScreen,
  ProphetJourneyScreen,
  LevelIntroScreen,
  LevelCompleteScreen,
  GameScreen,
} from './screens';

function App() {
  return (
    <div className="App">
      <Routes>
        {/* Game Mode Selection Screen */}
        <Route path="/" element={<GameModeScreen />} />

        {/* ==================== MOSQUE BUILDER ==================== */}
        {/* Home / Welcome Screen */}
        <Route path="/home" element={<HomeScreen />} />

        {/* Level Select Screen */}
        <Route path="/levels" element={<LevelSelectScreen />} />

        {/* Pre-Level Intro Screen */}
        <Route path="/intro/:levelId" element={<IntroScreen />} />

        {/* Gameplay Screen */}
        <Route path="/play/:levelId" element={<GameplayScreen />} />

        {/* Level Completion Screen */}
        <Route path="/complete/:levelId" element={<CompletionScreen />} />

        {/* Architect's Notebook */}
        <Route path="/notebook" element={<NotebookScreen />} />

        {/* ==================== PROPHET STORIES ==================== */}
        {/* Prophet Selection Screen */}
        <Route path="/prophets" element={<ProphetsListScreen />} />

        {/* Prophet Journey Map */}
        <Route path="/prophet/:prophetId" element={<ProphetJourneyScreen />} />

        {/* Level Intro Screen */}
        <Route path="/prophet/:prophetId/level/:levelId/intro" element={<LevelIntroScreen />} />

        {/* Game Screen (individual mini-game) */}
        <Route path="/prophet/:prophetId/level/:levelId/game/:gameId" element={<GameScreen />} />

        {/* Level Complete Screen */}
        <Route path="/prophet/:prophetId/level/:levelId/complete" element={<LevelCompleteScreen />} />
      </Routes>
    </div>
  );
}

export default App;
