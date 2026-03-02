function AnimationControls({ isPlaying, speed, onToggle, onSpeedChange }) {
  const speeds = [
    { value: 'slow', label: '느리게', emoji: '🐢' },
    { value: 'normal', label: '보통', emoji: '🐱' },
    { value: 'fast', label: '빠르게', emoji: '⚡' },
  ];

  return (
    <div className="controls-container">
      <button
        className={`play-btn ${isPlaying ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-label={isPlaying ? '춤 멈추기' : '춤 시작하기'}
      >
        <span className="btn-icon">{isPlaying ? '⏸' : '▶'}</span>
        <span className="btn-text">{isPlaying ? '멈추기' : '춤추기!'}</span>
      </button>

      <div className="speed-controls" role="group" aria-label="속도 조절">
        <span className="speed-label">속도:</span>
        {speeds.map(({ value, label, emoji }) => (
          <button
            key={value}
            className={`speed-btn ${speed === value ? 'active' : ''}`}
            onClick={() => onSpeedChange(value)}
            aria-pressed={speed === value}
            aria-label={`속도 ${label}`}
          >
            {emoji} {label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default AnimationControls;
