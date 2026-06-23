import { CircularMovement } from '../movement/CircularMovement.js';
import { EllipticalMovement } from '../movement/EllipticalMovement.js';
import { Figure8Movement } from '../movement/Figure8Movement.js';
import { LinearMovement } from '../movement/LinearMovement.js';
import { SpiralMovement } from '../movement/SpiralMovement.js';

const MOVEMENT_REGISTRY = {
  circular: new CircularMovement(),
  elliptical: new EllipticalMovement(),
  figure8: new Figure8Movement(),
  linear: new LinearMovement(),
  spiral: new SpiralMovement()
};

export function getMovementStrategy(type) {
  return MOVEMENT_REGISTRY[type];
}

export function getMovementTypes() {
  return Object.entries(MOVEMENT_REGISTRY).map(([key, strat]) => ({
    key,
    name: strat.name
  }));
}

export function getConfigFieldsFor(type) {
  const strat = MOVEMENT_REGISTRY[type];
  return strat ? strat.getConfigFields() : [];
}

export class CelestialBody {
  constructor({
    name = 'Planet',
    color = '#ff8800',
    size = 10,
    movementType = 'circular',
    movementParams = null,
    phase = 0
  } = {}) {
    this.name = name;
    this.color = color;
    this.size = size;
    this.x = 400;
    this.y = 300;
    this.id = CelestialBody._nextId++;
    this.movementType = movementType;
    this.movementParams = movementParams || (MOVEMENT_REGISTRY[movementType] ? MOVEMENT_REGISTRY[movementType].getDefaultParams() : {});
    this.phase = phase;
    this.trail = [];
    this.maxTrail = 150;
    this.isStar = false;
  }

  update(time, center) {
    const strategy = MOVEMENT_REGISTRY[this.movementType];
    if (strategy) {
      const pos = strategy.update(this, time, center);
      this.x = pos.x;
      this.y = pos.y;
      this.trail.push({ x: pos.x, y: pos.y });
      if (this.trail.length > this.maxTrail) {
        this.trail.splice(0, this.trail.length - this.maxTrail);
      }
    }
  }
}

CelestialBody._nextId = 0;
