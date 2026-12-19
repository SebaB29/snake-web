import { KEYS } from "./constants.js";

// Serpiente: lista de segmentos [x, y]. El último elemento es la cabeza.
export class Snake {
  constructor() {
    this.coordinates = [
      [0, 0],
      [1, 0],
      [2, 0],
    ];
    this.colour = "#1A8500";
  }

  get head() {
    return this.coordinates[this.coordinates.length - 1];
  }

  get tail() {
    return this.coordinates[0];
  }

  // Avanza un paso: añade una nueva cabeza y quita la cola (longitud constante).
  move(direction) {
    const [dx, dy] = KEYS[direction];
    const [hx, hy] = this.head;
    this.coordinates.push([hx + dx, hy + dy]);
    this.coordinates.shift();
  }

  // Crece: duplica la cola al inicio de la lista.
  eatFruit() {
    this.coordinates.unshift([this.tail[0], this.tail[1]]);
  }

  // Choque con el propio cuerpo (sin contar la cabeza) o con un obstáculo.
  hasCrashed(obstacles) {
    const [hx, hy] = this.head;
    const hitsSelf = this.coordinates
      .slice(0, -1)
      .some(([x, y]) => x === hx && y === hy);
    const hitsObstacle = obstacles.some(([x, y]) => x === hx && y === hy);
    return hitsSelf || hitsObstacle;
  }
}
