export function ControlPanel({
  running,
  speed,
  onToggleRunning,
  onSpeedChange,
  onReset
}) {
  return (
    <div className="panel">
      <div className="panel-section panel-header-section">
        <h1 className="app-title">Solar System</h1>
        <p className="app-subtitle">Interactive 2D Simulation</p>

        <div className="global-buttons">
          <button className={`btn ${running ? 'btn-pause' : 'btn-play'}`} onClick={onToggleRunning}>
            {running ? '\u23f8 Pause' : '\u23f5 Play'}
          </button>
          <button className="btn btn-reset" onClick={onReset}>
            &#x21ba; Reset
          </button>
        </div>

        <div className="speed-control">
          <div className="speed-header">
            <span className="speed-label">Simulation Speed</span>
            <span className="speed-value">{speed.toFixed(1)}x</span>
          </div>
          <input
            type="range"
            className="speed-slider"
            min={0}
            max={5}
            step={0.1}
            value={speed}
            onChange={e => onSpeedChange(parseFloat(e.target.value))}
          />
          <div className="speed-labels">
            <span>0x</span>
            <span>1x</span>
            <span>5x</span>
          </div>
        </div>
      </div>
    </div>
  );
}
