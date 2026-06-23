import { useCallback, useState } from 'react';
import { Simulation } from '../core/Simulation.js';
import { getMovementTypes } from '../core/CelestialBody.js';

const COLORS = ['#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#3bc9db', '#748ffc', '#b197fc', '#f783ac', '#63e6be', '#e599f7'];

export function useSimulation(width, height) {
  const [simRef] = useState(() => {
    const sim = new Simulation(width, height);
    sim.seedSolarSystem();
    return { current: sim };
  });
  const [, forceRender] = useState(0);

  const getPlanets = useCallback(() => {
    return simRef.current.planets.map(p => ({
      id: p.id,
      name: p.name,
      color: p.color,
      size: p.size,
      movementType: p.movementType,
      movementParams: { ...p.movementParams }
    }));
  }, [simRef]);

  const addPlanet = useCallback(() => {
    const sim = simRef.current;
    const idx = sim.planets.length;
    const color = COLORS[idx % COLORS.length];
    const types = getMovementTypes();
    const type = types[(idx + 1) % types.length];
    sim.addPlanet({
      name: `Planet ${sim.planets.length + 1}`,
      color,
      size: 8 + Math.random() * 6,
      movementType: type.key,
      movementParams: null,
      phase: Math.random() * Math.PI * 2
    });
    forceRender(n => n + 1);
  }, [simRef]);

  const removePlanet = useCallback((id) => {
    simRef.current.removePlanet(id);
    forceRender(n => n + 1);
  }, [simRef]);

  const updatePlanet = useCallback((id, changes) => {
    const planet = simRef.current.planets.find(p => p.id === id);
    if (planet) {
      Object.assign(planet, changes);
      forceRender(n => n + 1);
    }
  }, [simRef]);

  const toggleRunning = useCallback(() => {
    const sim = simRef.current;
    sim.running = !sim.running;
    forceRender(n => n + 1);
  }, [simRef]);

  const setSpeed = useCallback((speed) => {
    simRef.current.speed = speed;
  }, [simRef]);

  const reset = useCallback(() => {
    const sim = simRef.current;
    sim.time = 0;
    for (const p of sim.planets) {
      p.trail.splice(0, p.trail.length);
    }
  }, [simRef]);

  const resize = useCallback((w, h) => {
    simRef.current.resize(w, h);
  }, [simRef]);

  return {
    simRef,
    getPlanets,
    addPlanet,
    removePlanet,
    updatePlanet,
    toggleRunning,
    setSpeed,
    reset,
    resize
  };
}
