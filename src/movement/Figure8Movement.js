import { MovementStrategy } from './MovementStrategy.js';

export class Figure8Movement extends MovementStrategy {
  get name() {
    return 'Figure-8';
  }

  update(planet, time, center) {
    const { speed, scale } = planet.movementParams;
    const t = time * speed + planet.phase;
    return {
      x: center.x + scale * Math.sin(t),
      y: center.y + scale * Math.sin(t * 2) / 2
    };
  }

  getConfigFields() {
    return [
      { key: 'speed', label: 'Speed', type: 'range', min: 0.1, max: 5, step: 0.1, default: 0.6 },
      { key: 'scale', label: 'Scale', type: 'range', min: 20, max: 300, step: 5, default: 130 }
    ];
  }
}
