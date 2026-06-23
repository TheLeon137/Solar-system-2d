import { MovementStrategy } from './MovementStrategy.js';

export class LinearMovement extends MovementStrategy {
  get name() {
    return 'Linear';
  }

  update(planet, time, center) {
    const { speed, length, angle: moveAngle } = planet.movementParams;
    const t = Math.sin(time * speed + planet.phase);
    const rad = (moveAngle * Math.PI) / 180;
    return {
      x: center.x + length * Math.cos(rad) * t,
      y: center.y + length * Math.sin(rad) * t
    };
  }

  getConfigFields() {
    return [
      { key: 'speed', label: 'Speed', type: 'range', min: 0.1, max: 5, step: 0.1, default: 0.8 },
      { key: 'length', label: 'Length', type: 'range', min: 20, max: 300, step: 5, default: 120 },
      { key: 'angle', label: 'Angle (°)', type: 'range', min: 0, max: 360, step: 5, default: 0 }
    ];
  }
}
