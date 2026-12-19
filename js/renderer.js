import {
  BOARD_COLUMNS,
  BOARD_ROWS,
  BOARD_SIDES,
  CELL_HEIGHT,
  CELL_WIDTH,
  COLOURS,
  HORIZONTAL_MARGIN,
  KEYS,
  VERTICAL_MARGIN,
  WINDOW_HEIGHT,
  WINDOW_WIDTH,
} from "./constants.js";

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    canvas.width = WINDOW_WIDTH;
    canvas.height = WINDOW_HEIGHT;
  }

  drawGame(game) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, WINDOW_WIDTH, WINDOW_HEIGHT);

    this._drawBackdrop();
    this._drawHud(game);
    this._drawBoard();
    this._drawObstacles(game.obstacles);
    this._drawFruit(game.fruit);
    this._drawSnake(game.snake, game.direction);

    if (game.paused) this._drawPaused();
  }

  _drawBackdrop() {
    const ctx = this.ctx;
    const grad = ctx.createLinearGradient(0, 0, 0, WINDOW_HEIGHT);
    grad.addColorStop(0, "#080f0c");
    grad.addColorStop(1, "#040806");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, WINDOW_WIDTH, WINDOW_HEIGHT);
  }

  _drawHud(game) {
    const ctx = this.ctx;
    const y = VERTICAL_MARGIN - 20;

    ctx.font = "700 13px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.textBaseline = "middle";

    ctx.textAlign = "left";
    ctx.fillStyle = "#86efac";
    ctx.fillText(`NIVEL ${game.level}`, BOARD_SIDES.left, y);

    const eatenInLevel = Math.max(0, 20 - game.fruit.quantityFruits);
    const barW = 110;
    const barH = 6;
    const barX = WINDOW_WIDTH / 2 - barW / 2;
    const barY = y - barH / 2;
    ctx.fillStyle = "rgba(148, 163, 184, 0.2)";
    this._roundRect(barX, barY, barW, barH, 3);
    ctx.fill();

    ctx.fillStyle = "#39ff14";
    this._roundRect(barX, barY, (barW * Math.min(eatenInLevel, 20)) / 20, barH, 3);
    ctx.fill();

    ctx.textAlign = "right";
    ctx.fillStyle = "#ffd700";
    ctx.fillText(`FRUTAS ${game.fruit.quantityFruits}`, BOARD_SIDES.right - 18, y);

    ctx.beginPath();
    ctx.arc(BOARD_SIDES.right - 6, y, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = "#ef4444";
    ctx.fill();

    const footerY = WINDOW_HEIGHT - 24;
    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.textAlign = "left";
    ctx.fillText("P · PAUSA", BOARD_SIDES.left, footerY);
    ctx.textAlign = "right";
    ctx.fillText("↑ ↓ ← → · MOVER", BOARD_SIDES.right, footerY);
  }

  _drawBoard() {
    const ctx = this.ctx;
    const x = BOARD_SIDES.left;
    const y = BOARD_SIDES.up;
    const w = BOARD_SIDES.right - BOARD_SIDES.left;
    const h = BOARD_SIDES.down - BOARD_SIDES.up;

    ctx.save();
    this._roundRect(x, y, w, h, 10);
    ctx.clip();

    for (let cx = 0; cx < BOARD_COLUMNS; cx++) {
      for (let cy = 0; cy < BOARD_ROWS; cy++) {
        const px = x + cx * CELL_WIDTH;
        const py = y + cy * CELL_HEIGHT;
        ctx.fillStyle = (cx + cy) % 2 === 0 ? "#0d1a14" : "#102119";
        ctx.fillRect(px, py, CELL_WIDTH + 0.5, CELL_HEIGHT + 0.5);
      }
    }

    ctx.strokeStyle = "rgba(57, 255, 20, 0.06)";
    ctx.lineWidth = 1;
    for (let cx = 1; cx < BOARD_COLUMNS; cx++) {
      const gx = x + cx * CELL_WIDTH;
      ctx.beginPath();
      ctx.moveTo(gx, y);
      ctx.lineTo(gx, y + h);
      ctx.stroke();
    }
    for (let cy = 1; cy < BOARD_ROWS; cy++) {
      const gy = y + cy * CELL_HEIGHT;
      ctx.beginPath();
      ctx.moveTo(x, gy);
      ctx.lineTo(x + w, gy);
      ctx.stroke();
    }

    ctx.restore();

    ctx.strokeStyle = "rgba(57, 255, 20, 0.55)";
    ctx.lineWidth = 2;
    this._roundRect(x, y, w, h, 10);
    ctx.stroke();
  }

  _drawObstacles(obstacles) {
    const ctx = this.ctx;
    for (const [cx, cy] of obstacles) {
      const px = HORIZONTAL_MARGIN + cx * CELL_WIDTH + 1.5;
      const py = VERTICAL_MARGIN + cy * CELL_HEIGHT + 1.5;
      const w = CELL_WIDTH - 3;
      const h = CELL_HEIGHT - 3;

      const grad = ctx.createLinearGradient(px, py, px, py + h);
      grad.addColorStop(0, "#d99b16");
      grad.addColorStop(1, "#7c4a08");

      ctx.fillStyle = grad;
      this._roundRect(px, py, w, h, 4);
      ctx.fill();

      ctx.strokeStyle = "rgba(255, 224, 102, 0.45)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = "rgba(15, 23, 42, 0.35)";
      ctx.fillRect(px + 3, py + h * 0.45, w - 6, 2);
    }
  }

  _drawFruit(fruit) {
    const ctx = this.ctx;
    const pulse = 0.92 + 0.08 * Math.sin(performance.now() * 0.006);

    for (const [cx, cy] of fruit.coordinates) {
      const centerX = HORIZONTAL_MARGIN + (cx + 0.5) * CELL_WIDTH;
      const centerY = VERTICAL_MARGIN + (cy + 0.5) * CELL_HEIGHT;
      const r = Math.min(CELL_WIDTH, CELL_HEIGHT) * 0.42 * pulse;

      ctx.save();
      ctx.shadowColor = "rgba(239, 68, 68, 0.65)";
      ctx.shadowBlur = 10;

      const grad = ctx.createRadialGradient(centerX - r * 0.3, centerY - r * 0.3, r * 0.15, centerX, centerY, r);
      grad.addColorStop(0, "#ff7b7b");
      grad.addColorStop(0.55, "#ef4444");
      grad.addColorStop(1, "#991b1b");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(centerX, centerY + 1, r * 1.04, r * 0.96, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Brillo
      ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
      ctx.beginPath();
      ctx.ellipse(centerX - r * 0.35, centerY - r * 0.25, r * 0.22, r * 0.13, -0.5, 0, Math.PI * 2);
      ctx.fill();

      // Tallo y hoja
      ctx.strokeStyle = "#78350f";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY - r * 0.75);
      ctx.quadraticCurveTo(centerX + 2, centerY - r * 1.25, centerX + 4, centerY - r * 1.3);
      ctx.stroke();

      ctx.fillStyle = "#4ade80";
      ctx.beginPath();
      ctx.ellipse(centerX + r * 0.45, centerY - r * 1.05, r * 0.35, r * 0.18, 0.35, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  _drawSnake(snake, direction = "RIGHT") {
    const coords = snake.coordinates;
    if (!coords.length) return;
    const ctx = this.ctx;

    const centers = coords.map(([cx, cy]) => [
      HORIZONTAL_MARGIN + (cx + 0.5) * CELL_WIDTH,
      VERTICAL_MARGIN + (cy + 0.5) * CELL_HEIGHT,
    ]);

    const thickness = Math.min(CELL_WIDTH, CELL_HEIGHT) * 0.78;

    // Cuerpo continuo conectado
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.shadowColor = "rgba(57, 255, 20, 0.32)";
    ctx.shadowBlur = 10;

    ctx.beginPath();
    ctx.moveTo(centers[0][0], centers[0][1]);
    for (let i = 1; i < centers.length; i++) {
      ctx.lineTo(centers[i][0], centers[i][1]);
    }
    ctx.strokeStyle = "#15803d";
    ctx.lineWidth = thickness;
    ctx.stroke();

    // Franja interior luminosa
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = thickness * 0.38;
    ctx.stroke();
    ctx.restore();

    // Cabeza con orientación, ojos y lengua sutil
    const [hx, hy] = centers[centers.length - 1];
    const [dx, dy] = KEYS[direction] ?? [1, 0];
    const angle = Math.atan2(dy, dx);

    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(angle);

    // Lengua bífida en pausa/movimiento
    ctx.strokeStyle = "#fb7185";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(thickness * 0.48, 0);
    ctx.lineTo(thickness * 0.82, 0);
    ctx.lineTo(thickness * 0.98, -3);
    ctx.moveTo(thickness * 0.82, 0);
    ctx.lineTo(thickness * 0.98, 3);
    ctx.stroke();

    // Cabeza
    const headGrad = ctx.createLinearGradient(-thickness * 0.5, 0, thickness * 0.65, 0);
    headGrad.addColorStop(0, "#22c55e");
    headGrad.addColorStop(1, "#86efac");
    ctx.fillStyle = headGrad;
    this._roundRect(-thickness * 0.55, -thickness * 0.56, thickness * 1.18, thickness * 1.12, thickness * 0.48);
    ctx.fill();

    // Ojos
    ctx.fillStyle = "#052e16";
    const eyeX = thickness * 0.16;
    const eyeY = thickness * 0.27;
    ctx.beginPath();
    ctx.arc(eyeX, -eyeY, 2.3, 0, Math.PI * 2);
    ctx.arc(eyeX, eyeY, 2.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(eyeX + 0.6, -eyeY - 0.5, 0.9, 0, Math.PI * 2);
    ctx.arc(eyeX + 0.6, eyeY - 0.5, 0.9, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  _drawPaused() {
    const ctx = this.ctx;
    ctx.save();
    ctx.fillStyle = "rgba(5, 10, 8, 0.65)";
    ctx.fillRect(BOARD_SIDES.left, BOARD_SIDES.up, BOARD_SIDES.right - BOARD_SIDES.left, BOARD_SIDES.down - BOARD_SIDES.up);

    ctx.fillStyle = "#ffd700";
    ctx.font = "800 24px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("PAUSA", WINDOW_WIDTH / 2, WINDOW_HEIGHT / 2);
    ctx.restore();
  }

  _roundRect(x, y, w, h, r) {
    const ctx = this.ctx;
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }
}
