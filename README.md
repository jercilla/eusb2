# Euskara B2.2 — Aditzak (eusb2)

App web estática, **mobile-first**, para practicar los **tiempos verbales del euskera**
en sesiones cortas (10 preguntas, ~5-10 min). Primera entrega centrada en el **modo
indikatiboa (indicativo)**. Pensada para crecer por destrezas y modos verbales.

## Qué hace

- **Sesiones de quiz aleatorias** de 10 preguntas, mezclando dos tipos:
  - **A — Elegir la forma:** autogeneradas desde las tablas de conjugación.
  - **B — Hueco en frase:** tomadas de los quizzes de verbos del curso.
- **Feedback inmediato** y botón **Azalpena** que explica por qué la correcta lo es
  y por qué cada distractor no.
- **Progreso en localStorage:** nivel de acierto global y por nivel, racha, e histórico
  de sesiones (gráfico de evolución en la portada).
- **Tema claro/oscuro**, interfaz en euskera.

## Estructura

```
index.html            Shell + navegación
assets/
  style.css           Estilos mobile-first (tema claro/oscuro)
  app.js              Router (hash) + portada/Hasiera
  saioa.js            Motor de sesión: generador de preguntas + explicaciones
  progress.js         localStorage: stats, niveles e histórico
data/
  aditzak.js          window.ADITZAK — paradigmas del indicativo (curados de los PDF)
  ariketak.js         window.ARIKETAK — huecos de verbos del curso (autogenerado)
tools/
  build_aditzak.py        (referencia) extracción de tablas desde los PDF
  pick_verb_blanks.py     genera data/ariketak.js desde contenido/galderak/*.json
```

Los datos se cargan como **variables JS globales** (no `fetch`), así funciona tanto en
**GitHub Pages** como abriendo `index.html` en local (`file://`), sin problemas de CORS.

## Uso local

Abrir `index.html` directamente en el navegador, o servir:

```bash
python3 -m http.server 8080    # luego http://localhost:8080
```

## Publicar en GitHub Pages

```bash
git init && git add -A && git commit -m "Euskara B2.2 — aditzak"
git branch -M main
git remote add origin <URL-del-repo>
git push -u origin main
```

Luego: *Settings → Pages → Build and deployment → Deploy from a branch → `main` / `root`*.
La app quedará en `https://<usuario>.github.io/eusb2/` (rutas relativas, funciona en subpath).

## Regenerar los datos (opcional)

Requiere el volcado del curso en `../EOI/moodle/curso_html/contenido/`:

```bash
python3 -I tools/pick_verb_blanks.py
```

## Próximas iteraciones

Otros modos verbales (ahalera, subjuntiboa, agintera), modo de escribir la forma,
y otras destrezas (irakurmena, entzumena, hiztegia) sobre este mismo esqueleto.
