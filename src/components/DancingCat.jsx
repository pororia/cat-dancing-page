import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';

function DancingCat({ isPlaying, speed, speedMultiplier }) {
  const duration = speedMultiplier;

  return (
    <div className="dancing-cat-container">
      <div
        className={`cat-stage ${isPlaying ? 'dancing' : 'paused'}`}
        style={{ '--dance-duration': `${duration}s` }}
      >
        <div className="cat-wrapper">
          <img
            src={catSvg}
            alt="춤추는 고양이"
            className="cat-image"
          />
          <div className="music-notes" aria-hidden="true">
            <span className="note note-1">♪</span>
            <span className="note note-2">♫</span>
            <span className="note note-3">♩</span>
            <span className="note note-4">♬</span>
          </div>
        </div>
      </div>

      <div className="stage-floor" aria-hidden="true">
        <div className="floor-line"></div>
        <div className="floor-line"></div>
        <div className="floor-line"></div>
      </div>

      {isPlaying && (
        <div className="disco-lights" aria-hidden="true">
          <div className="light light-1"></div>
          <div className="light light-2"></div>
          <div className="light light-3"></div>
        </div>
      )}
    </div>
  );
}

export default DancingCat;
