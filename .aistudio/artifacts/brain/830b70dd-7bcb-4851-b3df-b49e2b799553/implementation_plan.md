# Optimización Móvil: Estilos & Técnicas en Formato Póster

Plan enfocado exclusivamente en optimizar la sección "Estilos & Técnicas" para dispositivos móviles, aumentando la altura vertical de las imágenes a una proporción póster editorial (215px de alto) sobre las dos filas continuas de movimiento infinito, sin alterar ninguna otra sección ni la estructura aprobada de la web.

> [!IMPORTANT]
> **Decisiones Críticas Confirmadas con el Usuario:**
> - **Altura vertical en móvil**: Formato póster de 210px a 220px de alto (`h-[215px]`), duplicando la presencia visual vertical respecto a los 105px actuales.
> - **Distribución de filas**: Se mantienen intactas las 2 filas con desplazamiento continuo opuesto (Row 1 a la derecha, Row 2 a la izquierda) para conservar el dinamismo visual.
> - **Cero cambios colaterales**: Restricción estricta respetada; no se alterará la estructura, textos, colores ni demás secciones (Hero, Portafolio, Presupuesto, Ubicación).

---

## 1. Overview & Core Concept

- **Qué hace**: Ajusta la geometría y proporción visual de las tarjetas interactivas de estilos de tatuaje en pantallas móviles (`< 640px`). Las tarjetas pasan de un aspecto apaisado recortado (165px ancho × 105px alto) a un formato vertical tipo póster fotográfico (155px ancho × 215px alto).
- **Audiencia objetivo**: Usuarios que navegan en smartphones en busca de inspiración de estilos de tatuaje (Blackwork, Fineline, Blackout, Neotradicional, Japonés, Anime).
- **Valor clave**: Las fotografías de cada estilo de tatuaje se aprecian con mayor detalle anatómico y nitidez en pantallas táctiles, facilitando la exploración con el pulgar y guiando al usuario al cotizador al hacer clic.

---

## 2. User Experience & Visual Design

### Flujo de Usuario en Móvil
1. El usuario se desplaza verticalmente por la página principal tras el Hero Banner.
2. Encuentra la sección **ESTILOS & TÉCNICAS** con dos filas cinemáticas continuas de tarjetas en formato póster vertical.
3. El mayor tamaño vertical permite observar los trazos, sombras y detalles de los tatuajes sin sensación de corte prematuro.
4. Al tocar cualquier tarjeta (feedback táctil `active:scale-95`), se selecciona el estilo y la página realiza un scroll suave hacia el cotizador de presupuesto preseleccionando dicho estilo.

### Identidad Visual & Jerarquía
- **Proporción de tarjeta móvil**: De `165px × 105px` a `155px × 215px` (`w-[155px] h-[215px] sm:w-[200px] sm:h-[135px] md:w-[240px] md:h-[155px]`).
- **Scrim de legibilidad**: Gradiente vertical `from-black/90 via-black/35 to-transparent` que garantiza contraste óptimo WCAG AA (texto blanco y subtítulo `#D7E2EA/70` sobre la imagen).
- **Indicador de acción**: Botón circular con icono `ArrowUpRight` en la esquina superior derecha (`w-6 h-6 rounded-full bg-black/60 border border-white/20`).

---

## 3. Key Product Decisions & Trade-Offs

- **Decisión 1: Proporción Póster (215px de altura) en lugar de Reel ultralargo (280px)**
  - *Enfoque elegido*: 215px de alto con ancho de 155px (~proporción 3:4).
  - *Por qué*: Mantiene el balance ergonómico; dos filas de 215px ocupan un área vertical cómoda y atractiva (~460px en total incluyendo títulos y espaciados) sin devorar el 100% de la pantalla ni cansar la navegación.
  - *Alternativas consideradas*: Tarjetas de 280px (demasiado altas para 2 filas simultáneas) o 165px (poco cambio visual respecto a lo actual).

- **Decisión 2: Preservación de las 2 filas continuas**
  - *Enfoque elegido*: Conservar ambas filas con movimiento continuo en direcciones opuestas.
  - *Por qué*: Aporta dinamismo cinemático premium y permite visualizar el doble de variedad de estilos en simultáneo.

- **Decisión 3: Cero modificaciones a la estructura global**
  - *Enfoque elegido*: Edición quirúrgica únicamente en los archivos de la sección de estilos (`MarqueeSection.tsx` en `src/` y `frontend/src/`).
  - *Por qué*: Cumplimiento estricto de la instrucción del usuario ("solo quiero modificar eso porque ya toda la estructura de la web me parece perfecta").

---

## 4. Technical Architecture & Data Strategy

### Diagrama de Jerarquía del Componente

```
┌────────────────────────────────────────────────────────┐
│                      App.tsx                           │
│  ├── Navbar                                            │
│  ├── HeroSection                                       │
│  ├── MarqueeSection (ESTILOS & TÉCNICAS) ◄── [OPTIMIZACIÓN]
│  │   ├── Encabezado & Título ("ESTILOS & TÉCNICAS")    │
│  │   ├── Fila 1 (Marquee Infinito Derecha)             │
│  │   │   └── Card Póster Móvil (155px × 215px)         │
│  │   │       ├── <img> Tatuaje (object-cover)          │
│  │   │       ├── Scrim Degradado (from-black/90)       │
│  │   │       ├── ArrowUpRight Icon                     │
│  │   │       └── Título & Subtítulo                    │
│  │   └── Fila 2 (Marquee Infinito Izquierda)           │
│  │       └── Card Póster Móvil (155px × 215px)         │
│  ├── ProjectsSection (Últimos Trabajos)                │
│  ├── CalculatorSection (Presupuesto)                   │
│  └── LocationSection / Footer                          │
└────────────────────────────────────────────────────────┘
```

### Mapeo de Archivos & Cambios
1. **`src/components/MarqueeSection.tsx`**:
   - Ajustar las clases de dimensión de los contenedores de tarjeta en Fila 1 y Fila 2:
     - Antes: `w-[165px] sm:w-[200px] md:w-[240px] h-[105px] sm:h-[125px] md:h-[145px]`
     - Después: `w-[155px] sm:w-[200px] md:w-[240px] h-[215px] sm:h-[135px] md:h-[155px]`
   - Ajustar el padding interno y gradiente para complementar la altura vertical en móvil.
   - El cálculo automático de ancho continuo con `ResizeObserver` actualizará la velocidad y repetición sin requerir cambios en el bucle de animación.
2. **`frontend/src/components/MarqueeSection.tsx`**:
   - Replicar exactamente la misma optimización para mantener consistencia en la build.
3. **Verificación**:
   - Ejecutar `lint_applet` y `compile_applet` para garantizar cero advertencias y cero regresiones.
