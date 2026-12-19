import { AMOUNT_FRUITS_TO_WIN, BOARD_COLUMNS, BOARD_ROWS } from "./constants.js";

// Fruta: aparece en una casilla libre (sin serpiente ni obstáculos).
export class Fruit {
  constructor(random = Math.random) {
    this.coordinates = [];
    this.colour = "#F00";
    this.quantityFruits = AMOUNT_FRUITS_TO_WIN;
    this._random = random;
  }

  // Coloca una nueva fruta en una casilla que no esté ocupada.
  place(snakeCoordinates, obstacleCoordinates) {
    const occupied = new Set(
      [...snakeCoordinates, ...obstacleCoordinates].map(([x, y]) => `${x},${y}`)
    );
    const free = [];
    for (let x = 0; x < BOARD_COLUMNS; x++) {
      for (let y = 0; y < BOARD_ROWS; y++) {
        if (!occupied.has(`${x},${y}`)) free.push([x, y]);
      }
    }
    if (free.length === 0) {
      this.coordinates = [];
      return;
    }
    const index = Math.floor(this._random() * free.length);
    this.coordinates = [free[index]];
  }

  // Se llama cuando la serpiente se come una fruta.
  decrement() {
    this.quantityFruits -= 1;
  }
}
