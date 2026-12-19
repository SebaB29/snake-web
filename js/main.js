import { GAME_FPS, WINDOW_HEIGHT, WINDOW_WIDTH } from "./constants.js";
import { Game, STATUS } from "./game.js";
import { Renderer } from "./renderer.js";

const ARROW_KEYS = {
  ArrowUp: "UP",
  ArrowDown: "DOWN",
  ArrowLeft: "LEFT",
  ArrowRight: "RIGHT",
};

// Punto de entrada: controla el ciclo de juego, los niveles y la entrada del usuario.
export function startApp(canvas) {
  const renderer = new Renderer(canvas);
  let level = 1;
  let game = new Game(level);
  let over = false;

  function restart() {
    level = 1;
    game = new Game(level);
    over = false;
  }

  function tick() {
    if (over) {
      renderer.drawGameOver();
      return;
    }

    const status = game.tick();
    if (status === STATUS.WON) {
      level += 1;
      game = new Game(level);
    } else if (status === STATUS.LOST) {
      over = true;
      renderer.drawGameOver();
      return;
    }

    renderer.drawGame(game);
  }

  window.addEventListener("keydown", (event) => {
    if (event.key in ARROW_KEYS) {
      event.preventDefault();
      if (!over) game.setMove(ARROW_KEYS[event.key]);
      return;
    }
    if (event.key.toUpperCase() === "P" && !event.repeat && !over) {
      game.handleKey("P");
    }
  });

  canvas.addEventListener("click", (event) => {
    if (!over) return;
    const { left, top, width, height } = canvas.getBoundingClientRect();
    const x = ((event.clientX - left) / width) * WINDOW_WIDTH;
    const y = ((event.clientY - top) / height) * WINDOW_HEIGHT;
    if (renderer.isRestartButtonAt(x, y)) {
      restart();
      renderer.drawGame(game);
    }
  });

  renderer.drawGame(game);
  setInterval(tick, 1000 / GAME_FPS);
}
