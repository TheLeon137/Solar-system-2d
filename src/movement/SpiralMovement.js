import { MovementStrategy } from './MovementStrategy.js';

export class SpiralMovement extends MovementStrategy {
  get name() {
    return 'Spiral';
  }

  update(planet, time, center) {
    const { speed, maxRadius, growthRate } = planet.movementParams;
    const angle = time * speed + planet.phase;
    const radius = Math.min(maxRadius, (time * growthRate) % maxRadius);
    return {
      x: center.x + radius * Math.cos(angle),
      y: center.y + radius * Math.sin(angle)
    };
  }

  getConfigFields() {
    return [
      { key: 'speed', label: 'Speed', type: 'range', min: 0.1, max: 5, step: 0.1, default: 1.5 },
      { key: 'maxRadius', label: 'Max Radius', type: 'range', min: 30, max: 350, step: 5, default: 200 },
      { key: 'growthRate', label: 'Growth Rate', type: 'range', min: 5, max: 60, step: 1, default: 25 }
    ];
  }
}
