import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';
import './styles/global.css';

function App() {
  const { isPlaying, speed, speedMultiplier, toggle, changeSpeed } = useAnimation(true);

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">
          <span className="title-emoji">🐱</span>
          고양이 댄스 파티
          <span className="title-emoji">🐱</span>
        </h1>
        <p className="app-subtitle">
          {isPlaying ? '신나게 춤추는 중... 🎵' : '쉬고 있어요... 😴'}
        </p>
      </header>

      <main className="app-main">
        <DancingCat
          isPlaying={isPlaying}
          speed={speed}
          speedMultiplier={speedMultiplier}
        />
      </main>

      <footer className="app-footer">
        <AnimationControls
          isPlaying={isPlaying}
          speed={speed}
          onToggle={toggle}
          onSpeedChange={changeSpeed}
        />
      </footer>
    </div>
  );
}

export default App;
