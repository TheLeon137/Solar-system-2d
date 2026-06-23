import { MovementStrategy } from './MovementStrategy.js';

export class CircularMovement extends MovementStrategy {
  get name() {
    return 'Circular';
  }

  update(planet, time, center) {
    const { speed, radius } = planet.movementParams;
    const angle = time * speed + planet.phase;
    return {
      x: center.x + radius * Math.cos(angle),
      y: center.y + radius * Math.sin(angle)
    };
  }

  getConfigFields() {
    return [
      { key: 'speed', label: 'Speed', type: 'range', min: 0.1, max: 5, step: 0.1, default: 1 },
      { key: 'radius', label: 'Radius', type: 'range', min: 20, max: 350, step: 5, default: 120 }
    ];
  }
}
