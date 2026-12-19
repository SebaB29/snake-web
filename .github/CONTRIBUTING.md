# 🤝 Contribuir a Snake Web

¡Gracias por sumarte! Este proyecto se mantiene simple, estático y fácil de probar[cite: 1].

## 🛠️ Entorno local

1. Cloná el repositorio y entrá a la carpeta:
   ```bash
   git clone https://github.com/SebaB29/snake-web.git
   cd snake-web
   ```
2. Probá el juego con `npm start` y verificá los tests antes de enviar cambios[cite: 1]:
   ```bash
   npm test
   ```

## 🌿 Ramas, commits y arquitectura

- **Rama base:** trabajá sobre ramas creadas desde `main` (por ejemplo `feat/hud-animado` o `fix/colision-borde`) y abrí un Pull Request hacia `main`[cite: 1].
- **Commits:** usá mensajes breves y descriptivos en español (por ejemplo `feat: agrega pulso a la fruta`, `fix: corrige bloqueo de giro 180°`, `docs: actualiza README`).
- **Separación de capas:** mantené las reglas del juego en `js/` sin acoplarlas al DOM; los cambios visuales deben respetar los `id` y contratos que espera `js/main.js`[cite: 1].
- **Sin dependencias innecesarias:** conservá el enfoque de módulos ES nativos sin *bundlers*[cite: 1].

## 🐛 Reportar bugs o proponer ideas

- Abrí un **Issue** indicando los pasos para reproducir, el navegador/SO y, si aplica, una captura de pantalla.
- Para cambios visuales o de *responsive*, incluí comparaciones antes/después en escritorio y móvil.

## 📬 Enviar un Pull Request

1. Asegurate de que `npm test` pase sin errores[cite: 1].
2. Completá la plantilla de PR (`PULL_REQUEST_TEMPLATE.md`) con el alcance y las verificaciones realizadas.
