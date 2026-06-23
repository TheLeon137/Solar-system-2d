export class Star {
  constructor({ name = 'Sun', color = '#ffdd00', size = 25, x = 0, y = 0 } = {}) {
    this.name = name;
    this.color = color;
    this.size = size;
    this.x = x;
    this.y = y;
    this.isStar = true;
  }
}
