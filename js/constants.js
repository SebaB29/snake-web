// Constantes del juego. Equivalentes a src/constant.py del proyecto original.

export const BOARD_ROWS = 21;
export const BOARD_COLUMNS = 21;

export const AMOUNT_FRUITS_TO_WIN = 20;
export const GAME_FPS = 8;

export const WINDOW_WIDTH = 500;
export const WINDOW_HEIGHT = 500;
export const HORIZONTAL_MARGIN = 40;
export const VERTICAL_MARGIN = 60;

export const BOARD_SIDES = {
  left: HORIZONTAL_MARGIN,
  right: WINDOW_WIDTH - HORIZONTAL_MARGIN,
  up: VERTICAL_MARGIN,
  down: WINDOW_HEIGHT - VERTICAL_MARGIN,
};

export const BOARD_WIDTH = BOARD_SIDES.right - BOARD_SIDES.left;
export const BOARD_HEIGHT = BOARD_SIDES.down - BOARD_SIDES.up;

// Tamaño de cada celda del tablero (no es cuadrada, igual que en la versión original).
export const CELL_WIDTH = BOARD_WIDTH / BOARD_COLUMNS;
export const CELL_HEIGHT = BOARD_HEIGHT / BOARD_ROWS;

export const BUTTON_SIDES = {
  left: WINDOW_WIDTH * (1 / 4),
  right: WINDOW_WIDTH * (3 / 4),
  up: 400,
  down: 450,
};

export const COLOURS = {
  snake: "#1A8500",
  fruit: "#F00",
  obstacle: "#CEB200",
  board: "#4CCD2C",
  boardBorder: "#22AB00",
  cellBorder: "#202020",
  text: "#FFFFFF",
  gameOverText: "#E3E4E5",
  buttonFill: "#000",
  buttonOutline: "#FFF",
};

// Movimientos posibles: nombre de la tecla -> desplazamiento (dx, dy).
export const KEYS = {
  UP: [0, -1],
  DOWN: [0, 1],
  LEFT: [-1, 0],
  RIGHT: [1, 0],
};

export const PAUSE_KEY = "P";
