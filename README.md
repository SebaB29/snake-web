# 🐍 Snake Web

Versión web del clásico juego Snake, portado desde la versión en Python (gamelib) a JavaScript y HTML5 Canvas. Sin dependencias ni proceso de build: son archivos estáticos que se pueden abrir directamente o desplegar en GitHub Pages.

## 🧩 Características

- **Niveles:** 7 niveles con obstáculos distintos. Cada nivel se completa comiendo 20 frutas.
- **Mecánica clásica:** la serpiente crece al comer y aparece una fruta nueva en una casilla libre.
- **Colisiones:** paredes, obstáculos y el propio cuerpo.
- **Pausa:** con la tecla `P`.
- **Menú de inicio:** la partida empieza al pulsar **Jugar**.
- **Ranking local:** los 10 mejores puntajes se guardan en el navegador (`localStorage`), con nombre (máx. 5 caracteres) y nivel alcanzado.
- **Mejor puntaje histórico** visible en el menú y en el panel lateral.

## 🏆 Puntaje

El puntaje es la cantidad de frutas comidas en toda la partida, sumando los niveles completados (20 frutas por nivel). Al perder, la partida se puede guardar con un nombre en el ranking.

## 🎮 Controles

| Tecla       | Acción         |
|-------------|----------------|
| ↑ / ↓ / ← / → | Mover          |
| P           | Pausa / Reanudar |
| Esc         | Salir al menú (sin guardar) |

No se puede girar 180° sobre el propio cuerpo: la serpiente ignora esa tecla.

Al perder aparece **GAME OVER**, donde se guarda la partida en el ranking y se puede volver a empezar o ir al menú.

## 📁 Estructura

```text
snake-web/
├── index.html          # Página principal
├── css/style.css       # Estilos
├── js/
│   ├── app.js          # Arranque
│   ├── main.js         # Ciclo de juego, niveles y entrada
│   ├── game.js         # Estado y reglas de una partida (sin DOM)
│   ├── snake.js        # Serpiente
│   ├── fruit.js        # Fruta
│   ├── obstacles.js    # Obstáculos por nivel
│   ├── renderer.js     # Dibujo del tablero en canvas
│   ├── scores.js       # Ranking local (localStorage)
│   └── constants.js    # Constantes (tamaños, colores, teclas)
├── tests/              # Pruebas de la lógica y del ranking
```

## 🚀 Puesta en marcha

Requisitos: un navegador moderno. Para las pruebas, Node.js 18 o superior.

```bash
# Servir en local (cualquier servidor estático sirve)
npm start            # http://localhost:8000

# Pruebas
npm test
```

## 🌐 Despliegue en GitHub Pages

El sitio se publica directamente desde la rama `main`, sin GitHub Actions:

1. En el repositorio, ir a **Settings → Pages**.
2. En **Build and deployment → Source**, elegir **Deploy from a branch**.
3. Elegir la rama **main** y la carpeta **/ (root)**, y guardar.

Cada push a `main` actualiza el sitio.

## 🛠️ Tecnologías

- HTML5 Canvas y JavaScript con módulos ES (sin frameworks)
- `node:test` para las pruebas unitarias
- GitHub Pages para el despliegue desde la rama `main`

## 📄 Licencia

MIT.
