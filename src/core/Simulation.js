import { CelestialBody } from './CelestialBody.js';
import { Star } from './Star.js';

const SOLAR_SYSTEM_DATA = [
  { name: 'Mercury', color: '#b0b0b0', size: 5,  movementType: 'circular', movementParams: { speed: 1.8, radius: 70 },  phase: 0 },
  { name: 'Venus',   color: '#f0d080', size: 7,  movementType: 'circular', movementParams: { speed: 1.4, radius: 95 },  phase: 1.2 },
  { name: 'Earth',   color: '#4dabf7', size: 8,  movementType: 'circular', movementParams: { speed: 1.0, radius: 125 }, phase: 2.5 },
  { name: 'Mars',    color: '#e06040', size: 6,  movementType: 'circular', movementParams: { speed: 0.8, radius: 160 }, phase: 3.8 },
  { name: 'Jupiter', color: '#d4a060', size: 15, movementType: 'circular', movementParams: { speed: 0.5, radius: 210 }, phase: 1.5 },
  { name: 'Saturn',  color: '#e8d098', size: 13, movementType: 'circular', movementParams: { speed: 0.38, radius: 260 }, phase: 4.2 },
  { name: 'Uranus',  color: '#80d0e0', size: 10, movementType: 'circular', movementParams: { speed: 0.28, radius: 310 }, phase: 2.0 },
  { name: 'Neptune', color: '#3060f0', size: 10, movementType: 'circular', movementParams: { speed: 0.2, radius: 350 },  phase: 5.5 }
];

export class Simulation {
  constructor(width, height) {
    this.star = new Star({ x: width / 2, y: height / 2 });
    this.planets = [];
    this.time = 0;
    this.speed = 1;
    this.running = true;
    this.center = { x: width / 2, y: height / 2 };
    this.width = width;
    this.height = height;
  }

  addPlanet(config) {
    const planet = new CelestialBody(config);
    this.planets.push(planet);
    return planet;
  }

  removePlanet(id) {
    const idx = this.planets.findIndex(p => p.id === id);
    if (idx !== -1) {
      this.planets.splice(idx, 1);
    }
  }

  seedSolarSystem() {
    for (const data of SOLAR_SYSTEM_DATA) {
      const params = { ...data.movementParams };
      this.addPlanet({
        name: data.name,
        color: data.color,
        size: data.size,
        movementType: data.movementType,
        movementParams: params,
        phase: data.phase
      });
    }
    this.time = 0;
  }

  update(deltaTime) {
    if (!this.running) return;
    this.time += deltaTime * this.speed;
    for (const planet of this.planets) {
      planet.update(this.time, this.center);
    }
  }

  resize(width, height) {
    this.width = width;
    this.height = height;
    this.center.x = width / 2;
    this.center.y = height / 2;
    this.star.x = width / 2;
    this.star.y = height / 2;
  }
}
