---
name: Cuando sea grande
description: Juegos de roles para jugar en familia, hechos por un papá para su hijo. Papel de cuaderno, trazo de crayón.
colors:
  papel: "#fffaf0"
  papel-claro: "#fffdf8"
  papel-suave: "#f6eedf"
  borde-suave: "#e5d9c3"
  tinta: "#3b2f2a"
  tinta-suave: "#5d4d45"
  coral: "#ef5b4b"
  coral-hover: "#e14d3d"
  sol: "#ffc933"
  cielo: "#4aa8e0"
  pasto: "#58b947"
  uva: "#8e5bc0"
typography:
  display:
    fontFamily: "Gochi Hand, cursive"
    fontSize: "2.75rem"
    fontWeight: 400
    lineHeight: 1.15
  title:
    fontFamily: "Gochi Hand, cursive"
    fontSize: "2.4rem"
    fontWeight: 400
    lineHeight: 1.15
  button:
    fontFamily: "Gochi Hand, cursive"
    fontSize: "1.3rem"
    fontWeight: 400
    lineHeight: 1.1
  note:
    fontFamily: "Patrick Hand, cursive"
    fontSize: "1.2rem"
    fontWeight: 400
    lineHeight: 1.3
  body:
    fontFamily: "Patrick Hand, Avenir Next, Segoe UI, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  md: "18px"
  lg: "26px"
  pill: "999px"
spacing:
  container: "1080px"
components:
  button-primary:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.tinta}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "11px 26px"
    height: "50px"
  button-secondary:
    backgroundColor: "{colors.papel-claro}"
    textColor: "{colors.tinta}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "11px 26px"
    height: "50px"
  card-principle:
    backgroundColor: "{colors.papel-claro}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.md}"
    padding: "24px 26px"
  panel-doctor:
    backgroundColor: "{colors.papel-claro}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.lg}"
    padding: "36px"
---

# Design System: Cuando sea grande

> Capturado de `styles.css` de la página y de `~/homelab/brand-kit/cuando-sea-grande/KIT.md`. Donde la página se aparta del kit, el kit manda y la diferencia se anota como **Deriva**.

## Overview
**Creative North Star: "La hoja del cuaderno de un papá"**

Una hoja de cuaderno sobre la que alguien dibujó con crayones y una mano firme: papel crema, contornos gruesos de tinta café, colores planos, mucho aire. Debe sentirse hecho por un papá para su hijo, no por una empresa para un mercado. La calma es una decisión de diseño: nada brilla, nada se mueve sin permiso, nada empuja a quedarse.

Se rechaza: degradados, brillo, 3D, kawaii genérico, arcoíris, wordmark multicolor (el nombre va en **una sola** tinta), y cualquier recurso de enganche (rachas, premios infinitos, urgencia).

**Key Characteristics:**
- Papel `#fffaf0` siempre de fondo; la tinta (no el negro) dibuja el contorno.
- Colores planos y pocos por pantalla (máximo 5 vivos); el color nunca es la única señal.
- Títulos manuscritos (Gochi Hand); cuerpo manuscrito legible (Patrick Hand) según el kit.
- Objetivos táctiles ≥ 64 px en lo que toca un niño; movimiento mínimo y siempre apagable.

## Colors
Papel y tinta hacen el 90 %; cinco crayones planos hacen el resto, cada uno con un oficio.

### Primary
- **Coral** (#ef5b4b): botón principal y "ojo aquí". Nunca para errores asustadores. Como texto solo en display grande.

### Secondary
- **Sol** (#ffc933): estrellas, premios, botón atrás; solo como relleno con contorno tinta.
- **Cielo** (#4aa8e0): calma e información (bata, agua). Relleno, no texto.
- **Pasto** (#58b947): "va bien", seleccionado; nunca el único indicador.
- **Uva** (#8e5bc0): imaginación; el único vivo que pasa AA como texto (4.6:1): etiquetas y nombres.

### Neutral
- **Papel** (#fffaf0), **Papel claro** (#fffdf8), **Papel suave** (#f6eedf), **Borde suave** (#e5d9c3): fondos y filetes.
- **Tinta** (#3b2f2a, 12.4:1) texto y contorno; **Tinta suave** (#5d4d45) texto secundario.

### Named Rules
**The One Ink Rule.** El wordmark "Cuando sea grande" va en un solo color de tinta; las letras multicolor de las apps son del juego, no de la marca.
**The Text Contrast Rule.** Texto informativo solo en Tinta, Tinta suave o Uva; Coral/Cielo/Pasto/Sol como texto únicamente en display ≥ 48 px y decorativo.

## Typography
**Display y botones:** Gochi Hand (local, OFL, sin CDN), con `cursive` de respaldo. **Cuerpo:** Patrick Hand según el kit.
El cuerpo usa Patrick Hand (`--font-cuerpo`) a 17px con `size-adjust: 115%` en el @font-face, porque su x-altura es baja; la pila de respaldo es Avenir Next / Segoe UI / system sans.

### Hierarchy
- **Display** (400, clamp 2rem–2.75rem, 1.15): título del hero.
- **Title** (400, clamp 1.9rem–2.4rem, 1.15): títulos de sección.
- **Button** (400, 1.3rem, 1.1): botones y pestañas.
- **Note** (Patrick Hand, 400): pies de captura de las pantallas de muestra.
- **Body** (400, 17px, 1.65, medida ≤ 54ch): párrafos.
- **Label**: kickers en mayúsculas cortas con espaciado, en Uva.

## Layout
Contenedor de 1080px, secciones separadas por un filete de crayón (`separador.svg`) y mucho aire vertical. Hero en dos columnas (texto + teléfono con capturas) que colapsa a una en ≤ 900px; navegación en menú desplegable en ≤ 720px. Una idea por sección.

## Elevation & Depth
Sin sombras difusas. La única profundidad es una **sombra dura de tinta** desplazada hacia abajo, como el borde de un crayón apoyado.
**Shadow Vocabulary:** `0 4px 0 #3b2f2a` (botones), `0 2px 0` (pestañas), `0 6px 0` (marco del teléfono). Al presionar, el botón baja 4px y la sombra desaparece.
**Deriva:** el fondo usa una trama de puntos (`radial-gradient`) con parallax; el kit pide fondo Papel liso.

## Shapes
Esquinas generosas: píldora (999px) para botones y etiquetas, 18px para tarjetas, 26px para paneles. **Deriva:** también hay radios sueltos de 10, 20, 22 y 30px fuera de la escala. Contornos de 2–2.5px en tinta. Los dibujos llevan el filtro "crayón" (ondulado leve) y trazo 4.5.

## Components
### Buttons
Píldora con contorno tinta 2.5px y sombra dura. **Primario:** coral con texto tinta (papel sobre coral daba 3.22:1; tinta da 3.85:1, por eso la etiqueta va a 24px, que cuenta como texto grande en WCAG). **Secundario:** papel claro con texto tinta. Hover: sube 1px; activo: baja 4px. **Objetivos táctiles:** ≥ 64px en la app infantil (regla dura del kit); ≥ 48px en esta página para adultos (botones, navegación, pestañas, selector de pantallas, enlaces del pie).
### Cards
Tarjeta de principio: papel claro, filete suave 1.5px, 18px de radio, barrita de crayón de 44×5px en uno de los cinco colores. Panel Doctor: papel claro, filete 2px, 26px.
### Tabs / Step switcher
Píldoras con contorno y sombra de 2px; la activa se rellena (selección con forma y contorno, no solo color).
### Navigation
Encabezado simple con ícono + nombre en Gochi Hand; enlaces en píldora con fondo papel suave al pasar.

## Do's and Don'ts
### Do:
- **Do** usar Papel `#fffaf0` de fondo y Tinta `#3b2f2a` para texto y contorno.
- **Do** dar a cada botón principal contorno tinta de 2.5px y sombra dura `0 4px 0`.
- **Do** respetar `prefers-reduced-motion` y mantener cualquier movimiento corto y de una sola vez.
- **Do** marcar lo seleccionado con ✓ y contorno grueso, no solo con color.
- **Do** escribir como un papá: "tú" en la página, "usted" en el manifiesto; di lo que hace, no lo que logrará.
### Don't:
- **Don't** usar degradados, brillo, 3D, kawaii genérico ni arcoíris.
- **Don't** pintar el wordmark de varios colores ni estirarlo, girarlo o recolorearlo.
- **Don't** poner texto informativo en Coral, Cielo, Pasto o Sol.
- **Don't** usar animaciones infinitas, scroll-jacking, rachas ni urgencia.
- **Don't** mostrar Ko-fi en pantallas de niños (solo tras el PIN en la app).
