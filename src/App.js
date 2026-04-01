import { Routes, Route } from 'react-router-dom';
import {
  HomeScreen,
  LevelSelectScreen,
  IntroScreen,
  GameplayScreen,
  CompletionScreen,
  NotebookScreen,
} from './screens';

function App() {
  return (
    <div className="App">
      <Routes>
        {/* Home / Welcome Screen */}
        <Route path="/" element={<HomeScreen />} />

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
      </Routes>
    </div>
  );
}

export default App;
