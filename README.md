# 🐍 Snake Web

Versión web del clásico juego Snake, portado desde la versión en Python (gamelib) a JavaScript y HTML5 Canvas. Sin dependencias ni proceso de build: son archivos estáticos que se pueden abrir directamente o desplegar en GitHub Pages.

## 🧩 Características

- **Niveles:** 7 niveles con obstáculos distintos. Cada nivel se completa comiendo 20 frutas.
- **Mecánica clásica:** la serpiente crece al comer y aparece una fruta nueva en una casilla libre.
- **Colisiones:** paredes, obstáculos y el propio cuerpo.
- **Pausa:** con la tecla `P`.

## 🎮 Controles

| Tecla       | Acción         |
|-------------|----------------|
| ↑ / ↓ / ← / → | Mover          |
| P           | Pausa / Reanudar |

Al perder aparece la pantalla de **GAME OVER** con el botón **RESTART**, que vuelve al nivel 1.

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
│   ├── renderer.js     # Dibujo en canvas
│   └── constants.js    # Constantes (tamaños, colores, teclas)
├── tests/game.test.js  # Pruebas de la lógica
└── .github/workflows/pages.yml  # Tests + despliegue a GitHub Pages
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

1. En el repositorio, ir a **Settings → Pages** y elegir **Source: GitHub Actions**.
2. Hacer push a `main`. El workflow `pages.yml` ejecuta las pruebas y publica el sitio.

## 🛠️ Tecnologías

- HTML5 Canvas y JavaScript con módulos ES (sin frameworks)
- `node:test` para las pruebas unitarias
- GitHub Actions para CI y despliegue

## 📄 Licencia

MIT.
