export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.showTrails = true;
    this.backgroundColor = '#0a0a1a';
  }

  render(simulation) {
    const { ctx } = this;
    const { width, height } = this.canvas;

    ctx.fillStyle = this.backgroundColor;
    ctx.fillRect(0, 0, width, height);

    for (const planet of simulation.planets) {
      if (this.showTrails) this._drawTrail(planet);
    }

    this._drawStar(simulation.star);

    for (const planet of simulation.planets) {
      this._drawPlanet(planet);
    }
  }

  _drawTrail(planet) {
    if (planet.trail.length < 2) return;
    const ctx = this.ctx;
    ctx.strokeStyle = planet.color + '60';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(planet.trail[0].x, planet.trail[0].y);
    for (let i = 1; i < planet.trail.length; i++) {
      ctx.lineTo(planet.trail[i].x, planet.trail[i].y);
    }
    ctx.stroke();
  }

  _drawPlanet(planet) {
    const ctx = this.ctx;
    ctx.save();
    ctx.shadowColor = planet.color;
    ctx.shadowBlur = 20;
    ctx.beginPath();
    ctx.arc(planet.x, planet.y, planet.size, 0, Math.PI * 2);
    ctx.fillStyle = planet.color;
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.font = '11px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.shadowColor = 'rgba(0,0,0,0.8)';
    ctx.shadowBlur = 4;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(planet.name, planet.x, planet.y - planet.size - 6);
    ctx.restore();
  }

  _drawStar(star) {
    const ctx = this.ctx;
    const gradient = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, 70);
    gradient.addColorStop(0, 'rgba(255, 200, 50, 0.4)');
    gradient.addColorStop(0.5, 'rgba(255, 200, 50, 0.1)');
    gradient.addColorStop(1, 'rgba(255, 200, 50, 0)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(star.x, star.y, 70, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.shadowColor = '#ffdd00';
    ctx.shadowBlur = 40;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fillStyle = star.color;
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size * 0.6, 0, Math.PI * 2);
    ctx.fillStyle = '#fffbe6';
    ctx.fill();
  }

  resize(width, height) {
    this.canvas.width = width;
    this.canvas.height = height;
  }
}
