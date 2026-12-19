import { test } from "node:test";
import assert from "node:assert/strict";

import { Game, STATUS } from "../js/game.js";
import { Snake } from "../js/snake.js";
import { Fruit } from "../js/fruit.js";
import {
  parseObstacleLevel,
  loadObstacles,
  getObstaclesForLevel,
} from "../js/obstacles.js";
import { AMOUNT_FRUITS_TO_WIN, BOARD_COLUMNS, BOARD_ROWS } from "../js/constants.js";

// Generador determinista para que las pruebas no dependan del azar.
const fixedRandom = () => 0;

test("la serpiente empieza con tres segmentos y se mueve a la derecha", () => {
  const snake = new Snake();
  assert.deepEqual(snake.coordinates, [
    [0, 0],
    [1, 0],
    [2, 0],
  ]);
  snake.move("RIGHT");
  assert.deepEqual(snake.head, [3, 0]);
  assert.equal(snake.coordinates.length, 3, "la longitud se mantiene al moverse");
});

test("comer una fruta hace crecer a la serpiente", () => {
  const snake = new Snake();
  snake.eatFruit();
  assert.equal(snake.coordinates.length, 4);
});

test("detecta choque con su propio cuerpo", () => {
  const snake = new Snake();
  snake.coordinates = [
    [5, 5],
    [6, 5],
    [6, 6],
    [5, 6],
    [5, 5],
  ];
  assert.equal(snake.hasCrashed([]), true);
});

test("detecta choque con un obstáculo", () => {
  const snake = new Snake();
  assert.equal(snake.hasCrashed([[2, 0]]), true);
  assert.equal(snake.hasCrashed([[9, 9]]), false);
});

test("la fruta nunca aparece sobre la serpiente ni sobre un obstáculo", () => {
  const fruit = new Fruit(fixedRandom);
  const snake = [[0, 0]];
  const obstacles = [[1, 0]];
  fruit.place(snake, obstacles);
  const [[x, y]] = fruit.coordinates;
  assert.ok(!(x === 0 && y === 0));
  assert.ok(!(x === 1 && y === 0));
  assert.ok(x >= 0 && x < BOARD_COLUMNS && y >= 0 && y < BOARD_ROWS);
});

test("salir del tablero hace perder la partida", () => {
  const game = new Game(1, { obstacles: [], random: fixedRandom });
  game.snake.coordinates = [
    [5, 1],
    [5, 1],
    [5, 0],
  ];
  game.setMove("UP"); // desde (5,0) la cabeza pasaría a (5,-1)
  assert.equal(game.tick(), STATUS.LOST);
});

test("chocar con un obstáculo hace perder la partida", () => {
  const game = new Game(1, { obstacles: [[3, 0]], random: fixedRandom });
  game.tick(); // la serpiente va a (3,0), donde hay un obstáculo
  assert.equal(game.status, STATUS.LOST);
});

test("comer todas las frutas gana el nivel", () => {
  const game = new Game(1, { obstacles: [], random: fixedRandom });
  game.fruit.quantityFruits = 1;
  game.fruit.coordinates = [[3, 0]];
  assert.equal(game.tick(), STATUS.WON);
});

test("comer una fruta reduce el contador y coloca una nueva", () => {
  const game = new Game(1, { obstacles: [], random: fixedRandom });
  game.fruit.coordinates = [[3, 0]];
  const before = game.fruit.quantityFruits;
  assert.equal(game.tick(), STATUS.PLAYING);
  assert.equal(game.fruit.quantityFruits, before - 1);
  assert.equal(game.snake.coordinates.length, 4, "creció");
  const [fx, fy] = game.fruit.coordinates[0];
  assert.ok(!game.snake.coordinates.some(([x, y]) => x === fx && y === fy));
});

test("la tecla P pausa y reanuda el juego", () => {
  const game = new Game(1, { obstacles: [], random: fixedRandom });
  game.handleKey("P");
  assert.equal(game.paused, true);
  const headBefore = [...game.snake.head];
  game.tick();
  assert.deepEqual(game.snake.head, headBefore, "no se mueve en pausa");
  game.handleKey("P");
  assert.equal(game.paused, false);
});

test("no se puede invertir la dirección (ir hacia atrás sobre uno mismo)", () => {
  const game = new Game(1, { obstacles: [], random: fixedRandom });
  game.setMove("LEFT"); // la serpiente va a la derecha: girar 180° se ignora
  assert.equal(game.lastMove, "RIGHT");
  game.tick();
  assert.equal(game.status, STATUS.PLAYING, "no choca consigo misma");
});

test("un giro de 180° con dos teclas en el mismo tick también se bloquea", () => {
  const game = new Game(1, { obstacles: [], random: fixedRandom });
  game.setMove("DOWN"); // giro de 90°: se acepta
  game.setMove("LEFT"); // opuesto a la dirección real (RIGHT): se ignora
  assert.equal(game.lastMove, "DOWN");
  game.tick();
  assert.equal(game.status, STATUS.PLAYING);
  assert.equal(game.direction, "DOWN");
});

test("sí se permite girar 90° y seguir jugando", () => {
  const game = new Game(1, { obstacles: [], random: fixedRandom });
  game.setMove("DOWN");
  assert.equal(game.lastMove, "DOWN");
  game.tick();
  assert.deepEqual(game.snake.head, [2, 1]);
});

test("setMove ignora teclas que no son de movimiento", () => {
  const game = new Game(1, { obstacles: [], random: fixedRandom });
  game.setMove("UP");
  assert.equal(game.lastMove, "UP");
  game.setMove("SPACE");
  assert.equal(game.lastMove, "UP");
});

test("los niveles se parsean como en el original", () => {
  const level1 = parseObstacleLevel(
    "10,3;10,4;10,5;10,6;10,7;10,8;10,9;10,10;10,11;10,12;10,13;10,14;10,15;10,16;10,17"
  );
  assert.equal(level1.length, 15);
  assert.deepEqual(level1[0], [10, 3]);
  assert.deepEqual(level1[14], [10, 17]);
});

test("hay 7 niveles de obstáculos y se repiten cíclicamente", () => {
  const obstacles = loadObstacles();
  assert.equal(obstacles.length, 7);
  assert.deepEqual(getObstaclesForLevel(8, obstacles), getObstaclesForLevel(1, obstacles));
});

test("la partida necesita AMOUNT_FRUITS_TO_WIN frutas para ganar", () => {
  const game = new Game(1, { obstacles: [], random: fixedRandom });
  assert.equal(game.fruit.quantityFruits, AMOUNT_FRUITS_TO_WIN);
});

test("fruitsEaten cuenta las frutas de la partida, incluidos los niveles anteriores", () => {
  const game = new Game(2, { obstacles: [], random: fixedRandom, eatenBefore: 20 });
  assert.equal(game.fruitsEaten, 20);
  game.fruit.coordinates = [[3, 0]];
  game.tick();
  assert.equal(game.fruitsEaten, 21);
});
