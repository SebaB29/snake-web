import { AMOUNT_FRUITS_TO_WIN, BOARD_COLUMNS, BOARD_ROWS, KEYS, PAUSE_KEY } from "./constants.js";
import { Snake } from "./snake.js";
import { Fruit } from "./fruit.js";
import { getObstaclesForLevel } from "./obstacles.js";

export const STATUS = {
  PLAYING: "playing",
  WON: "won",
  LOST: "lost",
};

// Dos direcciones son opuestas si sus desplazamientos se cancelan (UP/DOWN, LEFT/RIGHT).
function isOpposite(a, b) {
  const [ax, ay] = KEYS[a];
  const [bx, by] = KEYS[b];
  return ax + bx === 0 && ay + by === 0;
}

// Estado de una partida de un nivel. No sabe nada de la pantalla.
export class Game {
  // eatenBefore: frutas comidas en niveles anteriores de la misma partida.
  constructor(level = 1, { obstacles, random, eatenBefore = 0 } = {}) {
    this.level = level;
    this.eatenBefore = eatenBefore;
    this.snake = new Snake();
    this.fruit = new Fruit(random);
    this.obstacles = obstacles ?? getObstaclesForLevel(level);
    // Dirección pedida por el jugador para el próximo paso.
    this.lastMove = "RIGHT";
    // Dirección del último paso realmente dado. Es la referencia para bloquear inversiones.
    this.direction = "RIGHT";
    this.paused = false;
    this.status = STATUS.PLAYING;

    this.fruit.place(this.snake.coordinates, this.obstacles);
  }

  // Frutas comidas en toda la partida (niveles anteriores + este nivel). Es el puntaje.
  get fruitsEaten() {
    return this.eatenBefore + (AMOUNT_FRUITS_TO_WIN - this.fruit.quantityFruits);
  }

  // Cambia la dirección de la serpiente con una tecla (ej. "UP", "LEFT").
  // Ignora teclas inválidas y la inversión (ir hacia atrás sobre uno mismo).
  setMove(key) {
    if (!(key in KEYS)) return;
    if (isOpposite(key, this.direction)) return;
    this.lastMove = key;
  }

  // Alterna la pausa con la tecla P.
  handleKey(key) {
    if (key === PAUSE_KEY && this.status === STATUS.PLAYING) {
      this.paused = !this.paused;
    }
  }

  isOutOfBounds([x, y]) {
    return x < 0 || x >= BOARD_COLUMNS || y < 0 || y >= BOARD_ROWS;
  }

  // Avanza un paso del juego. Devuelve el estado resultante.
  tick() {
    if (this.status !== STATUS.PLAYING || this.paused) {
      return this.status;
    }

    this.snake.move(this.lastMove);
    this.direction = this.lastMove;

    if (this.isOutOfBounds(this.snake.head) || this.snake.hasCrashed(this.obstacles)) {
      this.status = STATUS.LOST;
      return this.status;
    }

    if (this._headOnFruit()) {
      this.snake.eatFruit();
      this.fruit.decrement();
      if (this.fruit.quantityFruits === 0) {
        this.status = STATUS.WON;
        return this.status;
      }
      this.fruit.place(this.snake.coordinates, this.obstacles);
    }

    return this.status;
  }

  _headOnFruit() {
    const [hx, hy] = this.snake.head;
    return this.fruit.coordinates.some(([x, y]) => x === hx && y === hy);
  }
}
