import { MovementStrategy } from './MovementStrategy.js';

export class EllipticalMovement extends MovementStrategy {
  get name() {
    return 'Elliptical';
  }

  update(planet, time, center) {
    const { speed, radiusX, radiusY } = planet.movementParams;
    const angle = time * speed + planet.phase;
    return {
      x: center.x + radiusX * Math.cos(angle),
      y: center.y + radiusY * Math.sin(angle)
    };
  }

  getConfigFields() {
    return [
      { key: 'speed', label: 'Speed', type: 'range', min: 0.1, max: 5, step: 0.1, default: 0.8 },
      { key: 'radiusX', label: 'Radius X', type: 'range', min: 20, max: 350, step: 5, default: 180 },
      { key: 'radiusY', label: 'Radius Y', type: 'range', min: 20, max: 350, step: 5, default: 80 }
    ];
  }
}
