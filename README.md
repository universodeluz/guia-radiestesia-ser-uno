# Guía práctica e ilustrada de radiestesia · Ser Uno

Guía interactiva de radiestesia para **personas, perros, gatos, caballos y aves**. Incluye mapa de chakras clicable, entrenador de práctica ciega anti-sesgo, bitácora persistente, simulador de péndulo y checklist de preparación.

🔗 **URL pública:** https://universodeluz.github.io/guia-radiestesia-ser-uno/

---

## ✨ Qué incluye

- **00 · Umbral del Ser Uno** — preceptos, marco operativo vs. no dual, entrenador de práctica ciega.
- **01 · Ciencia y fundamentos** — efecto ideomotor, simulador de micromovimiento, postura.
- **02 · Familias de péndulos** — madera, metal, minerales, Mermet/testigo, con tabla de higiene.
- **03 · Postura y cierre** — checklist persistente (6 pasos), regla multiespecie, nota ética.
- **04 · Código personal** — simulador de péndulo animado (Sí/No/Tal vez/Neutro), pausa de retorno.
- **05 · Precisión en las preguntas** — ejemplos de preguntas cerradas y adecuadas.
- **06 · Chakras comparados** — mapa interactivo para **Persona, Perro, Gato, Caballo, Ave y Testigo**, con detalle por chakra, bitácora por especie y exportación MD/JSON.
- **07 · Fuentes** — referencias históricas y bibliográficas.

Además:
- Tema **cosmos estelar** (canvas animado) y **pergamino claro**, con preferencia persistente.
- **PWA instalable** (manifest + service worker).
- **Accesibilidad**: `aria-live`, navegación por teclado en el mapa, `prefers-reduced-motion`.
- **Sin dependencias externas**: todo el CSS, JS y SVG están inline.

---

## 📁 Estructura del repositorio
guia-radiestesia-ser-uno/
├── index.html          # Página principal (HTML + CSS + JS inline)
├── og-image.png        # Imagen social 1200×630 (Open Graph / Twitter)
├── icon-192.png        # Icono PWA 192×192
├── icon-512.png        # Icono PWA 512×512
├── manifest.json       # Manifiesto PWA
├── sw.js               # Service Worker (caché offline)
├── 404.html            # Redirección a la guía
└── README.md           # Este archivo

---

## 🚀 Publicar en GitHub Pages

1. Sube todos los archivos a la rama `main` en la raíz del repo.
2. Ve a **Settings → Pages**.
3. Source: **Deploy from a branch** → Branch: `main` → Folder: `/ (root)` → **Save**.
4. Espera 1–2 minutos. La URL será:https://github.com/universodeluz/guia-radiestesia-ser-uno/
5. 
> ⚠️ **Importante:** el repositorio debe llamarse `guia-radiestesia-ser-uno` (sin guion ni punto final). Si tiene otro nombre, la URL cambia y los metadatos `og:url` / `canonical` del `index.html` deben actualizarse.

---

## 🛠️ Cómo editar

### Cambiar contenido de texto
Todo el contenido está en `index.html`. Busca la sección por su `id` (`#ser-uno`, `#ciencia`, `#familias`, etc.).

### Añadir o editar chakras
En el `<script>`, busca `chakrasBySubject` y edita el array de la especie correspondiente:

```js
Persona: [
  { name: '1. Raíz', zone: 'Base de la columna', note: 'Inicio ascendente obligatorio (1 → 7).', type: 'vertical', x: 150, y: 360 },
  // ...
]
