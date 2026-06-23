import { useState, useCallback } from 'react';
import { SolarCanvas } from './components/SolarCanvas.jsx';
import { ControlPanel } from './components/ControlPanel.jsx';
import { useSimulation } from './hooks/useSimulation.js';
import './App.css';

export default function App() {
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const {
    simRef,
    toggleRunning,
    reset
  } = useSimulation(dimensions.width, dimensions.height);

  const [speed, setSpeed] = useState(1);
  const [running, setRunning] = useState(true);

  const handleResize = useCallback((w, h) => {
    setDimensions({ width: w, height: h });
    simRef.current.resize(w, h);
  }, [simRef]);

  const handleToggleRunning = useCallback(() => {
    toggleRunning();
    setRunning(simRef.current.running);
  }, [toggleRunning, simRef]);

  const handleReset = useCallback(() => {
    reset();
  }, [reset]);

  const handleSpeedChange = useCallback((v) => {
    setSpeed(v);
    simRef.current.speed = v;
  }, [simRef]);

  return (
    <div className="app">
      <SolarCanvas simRef={simRef} onResize={handleResize} />
      <ControlPanel
        running={running}
        speed={speed}
        onToggleRunning={handleToggleRunning}
        onSpeedChange={handleSpeedChange}
        onReset={handleReset}
      />
    </div>
  );
}
