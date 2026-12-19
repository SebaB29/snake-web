import {
  BOARD_SIDES,
  CELL_HEIGHT,
  CELL_WIDTH,
  COLOURS,
  HORIZONTAL_MARGIN,
  VERTICAL_MARGIN,
  WINDOW_HEIGHT,
  WINDOW_WIDTH,
} from "./constants.js";

// Dibuja el tablero en un <canvas>. Replica el aspecto de graphics/game_render.py.
// Los menús y la pantalla de fin de partida son HTML (ver index.html), no se dibujan aquí.
export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    canvas.width = WINDOW_WIDTH;
    canvas.height = WINDOW_HEIGHT;
  }

  drawGame(game) {
    this._clear();
    this._drawLevel(game.level);
    this._drawFruitCounter(game.fruit);
    this._drawKeys();
    this._drawBoard();
    this._drawElement(game.snake.coordinates, game.snake.colour);
    this._drawElement(game.fruit.coordinates, game.fruit.colour);
    this._drawElement(game.obstacles, COLOURS.obstacle);
    if (game.paused) this._drawPaused();
  }

  _clear() {
    this.ctx.fillStyle = "#000";
    this.ctx.fillRect(0, 0, WINDOW_WIDTH, WINDOW_HEIGHT);
  }

  _drawLevel(level) {
    this._drawText(`Level ${level}`, HORIZONTAL_MARGIN + 25, VERTICAL_MARGIN - 15);
  }

  _drawFruitCounter(fruit) {
    this._drawText(
      `Fruits: ${fruit.quantityFruits}`,
      WINDOW_WIDTH - HORIZONTAL_MARGIN * 2.6,
      VERTICAL_MARGIN - 15
    );
    // Círculo con el color de la fruta actual.
    const ctx = this.ctx;
    ctx.beginPath();
    ctx.ellipse(WINDOW_WIDTH - 54.5, VERTICAL_MARGIN - 16.5, 7.5, 7.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = fruit.colour;
    ctx.fill();
  }

  _drawKeys() {
    const y = WINDOW_HEIGHT - 30;
    this._drawText("↑ ↓ ← →", WINDOW_WIDTH / 2 + HORIZONTAL_MARGIN * 2 - 10, y, { size: 15 });
    this._drawText("P: Pause", WINDOW_WIDTH / 2 - HORIZONTAL_MARGIN * 2, y, { size: 15 });
  }

  _drawBoard() {
    const ctx = this.ctx;
    const x = BOARD_SIDES.left;
    const y = BOARD_SIDES.up;
    const w = BOARD_SIDES.right - BOARD_SIDES.left;
    const h = BOARD_SIDES.down - BOARD_SIDES.up;
    ctx.fillStyle = COLOURS.board;
    ctx.fillRect(x, y, w, h);
    ctx.lineWidth = 2;
    ctx.strokeStyle = COLOURS.boardBorder;
    ctx.strokeRect(x, y, w, h);
  }

  // Dibuja una lista de celdas [x, y] como óvalos del color indicado.
  _drawElement(cells, colour) {
    const ctx = this.ctx;
    for (const [cx, cy] of cells) {
      const left = HORIZONTAL_MARGIN + CELL_WIDTH * cx;
      const top = VERTICAL_MARGIN + CELL_HEIGHT * cy;
      ctx.beginPath();
      ctx.ellipse(
        left + CELL_WIDTH / 2,
        top + CELL_HEIGHT / 2,
        CELL_WIDTH / 2,
        CELL_HEIGHT / 2,
        0,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = colour;
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = COLOURS.cellBorder;
      ctx.stroke();
    }
  }

  _drawPaused() {
    this._drawText("PAUSED", WINDOW_WIDTH / 2, VERTICAL_MARGIN + 20, { size: 18 });
  }

  _drawText(text, x, y, { size = 12, colour = COLOURS.text } = {}) {
    const ctx = this.ctx;
    ctx.font = `bold ${size}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    ctx.fillStyle = colour;
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.fillText(text, x, y);
  }
}
