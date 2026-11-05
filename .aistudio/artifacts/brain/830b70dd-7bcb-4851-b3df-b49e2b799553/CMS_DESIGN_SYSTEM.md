# Francisco.art CMS — Design System & Layout Specification

Guía oficial de especificación técnica, estética y maquetación para replicar de forma idéntica el diseño visual del panel CMS en cualquier otra aplicación web.

---

## 1. Filosofía de Diseño: *Neumorphic Clean & Soft UI*

A diferencia de los paneles de administración genéricos (planos y oscuros), este CMS implementa una estética **Neumórfica Luminosa (Soft UI)** de alta legibilidad, combinando:
1. **Luz Direccional y Sombras Duales:** Cada superficie proyecta una sombra clara superior-izquierda (reflejo de luz blanca) y una sombra oscura suave inferior-derecha (oclusión ambiental).
2. **Bordes Nítidos de Contraste (`#CBD5E1` / `#94A3B8`):** Evitan la pérdida de accesibilidad típica del neumorfismo clásico, garantizando bordes definidos en cualquier monitor.
3. **Fondo de Textura Orgánica:** Mármol blanco cálido o gradiente slate suave (`/marble-bg.jpg` o `#F1F5F9`).
4. **Acabado Glassmorphism Sutil:** `backdrop-filter: blur(8px)` en cabeceras y barras de navegación flotantes.

---

## 2. Paleta de Colores y Tokens

### Colores Base y Superficies
| Token / Nombre | Hex | Uso Principal |
| :--- | :--- | :--- |
| **Canvas / Background** | `#F1F5F9` / `#EAEDF2` | Fondo general de la página y área de scroll |
| **Surface Flat** | `rgba(243, 245, 248, 0.94)` | Fondo de tarjetas y paneles elevados (`.neu-card`, `.neu-flat`) |
| **Surface Inset** | `#E2E6EE` | Fondo de campos de texto y pistas hundidas (`.neu-inset`) |
| **Track Bar** | `#DEE3EB` | Pista de navegación segmentada (`.neu-nav-track`) |
| **Border Default** | `#CBD5E1` (Slate 300) | Bordes principales de cajas y separadores |
| **Border Active / Dark** | `#94A3B8` (Slate 400) | Bordes de elementos enfocados, activos o seleccionados |
| **Text Primary** | `#0F172A` (Slate 900) | Títulos principales, números clave, texto destacado |
| **Text Body** | `#1E293B` (Slate 800) | Texto general y valores de tablas |
| **Text Muted** | `#475569` (Slate 600) | Etiquetas secundarias, descripciones, metadata |
| **Text Subtle** | `#64748B` (Slate 500) | Placeholders y textos de ayuda |

### Colores de Acento y Estados
| Estado | Color Hex | Color Texto | Uso |
| :--- | :--- | :--- | :--- |
| **Brand Accent (Purple)** | `#7E22CE` / `#9333EA` | `#FFFFFF` | Íconos de autenticación, botones primarios, focus |
| **Success (Green)** | `#16A34A` (bg: `#DCFCE7`) | `#166534` | Estado "Confirmada", servidor conectado, éxito |
| **Warning (Amber)** | `#F59E0B` (bg: `#FEF3C7`) | `#92400E` | Estado "Pendiente", avisos de atención, badges |
| **Danger (Crimson)** | `#E11D48` (bg: `#FFE4E6`) | `#9F1239` | Cerrar sesión, eliminar registro, alertas críticas |
| **Info / Neutral** | `#E2E8F0` | `#334155` | Badges de conteo, etiquetas neutras |

---

## 3. Clases de Utilidad CSS (Neumorfismo)

Agrega estas clases a tu archivo global CSS (`index.css` o `globals.css`):

```css
/* ==========================================================
   NEUMORPHIC DESIGN SYSTEM - CMS SOFT UI
   ========================================================== */

/* 1. Tarjeta o contenedor principal elevado */
.neu-card {
  background: rgba(243, 245, 248, 0.94);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 7px 7px 18px rgba(148, 163, 184, 0.45), -7px -7px 18px rgba(255, 255, 255, 0.98);
  border: 1px solid #CBD5E1;
}

/* 2. Superficie plana elevada (badges, modales, items activos) */
.neu-flat {
  background: rgba(243, 245, 248, 0.93);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  box-shadow: 6px 6px 14px rgba(148, 163, 184, 0.45), -6px -6px 14px rgba(255, 255, 255, 0.95);
  border: 1px solid #CBD5E1;
}

.neu-flat-sm {
  background: rgba(243, 245, 248, 0.93);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  box-shadow: 4px 4px 9px rgba(148, 163, 184, 0.4), -4px -4px 9px rgba(255, 255, 255, 0.9);
  border: 1px solid #CBD5E1;
}

/* 3. Superficie hundida / Inset (Inputs, textareas, selects, tracks) */
.neu-inset {
  background: #E2E6EE;
  box-shadow: inset 3px 3px 6px rgba(148, 163, 184, 0.52), inset -3px -3px 6px rgba(255, 255, 255, 0.95);
  border: 1px solid #CBD5E1;
}

.neu-inset-sm {
  background: #E2E6EE;
  box-shadow: inset 2px 2px 4px rgba(148, 163, 184, 0.48), inset -2px -2px 4px rgba(255, 255, 255, 0.9);
  border: 1px solid #CBD5E1;
}

/* 4. Botones interactivos con feedback táctil */
.neu-btn {
  background: #F3F5F8;
  box-shadow: 4px 4px 10px rgba(148, 163, 184, 0.42), -4px -4px 10px rgba(255, 255, 255, 0.95);
  border: 1px solid #CBD5E1;
  transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
}

.neu-btn:hover {
  box-shadow: 6px 6px 14px rgba(148, 163, 184, 0.52), -6px -6px 14px rgba(255, 255, 255, 1);
  transform: translateY(-1px);
  border-color: #94A3B8;
}

.neu-btn:active {
  box-shadow: inset 2px 2px 5px rgba(148, 163, 184, 0.55), inset -2px -2px 5px rgba(255, 255, 255, 0.95);
  transform: translateY(0);
}

/* 5. Barra / Pista de navegación con tabs */
.neu-nav-track {
  background: #DEE3EB;
  box-shadow: inset 3px 3px 7px rgba(148, 163, 184, 0.5), inset -3px -3px 7px rgba(255, 255, 255, 0.9);
  border: 1px solid #CBD5E1;
}
```

---

## 4. Tipografía y Jerarquía

- **Fuente Principal (UI):** `Kanit, sans-serif` (o `Inter` / `Plus Jakarta Sans`).
- **Monospace (Códigos y Tokens):** `JetBrains Mono, Menlo, monospace`.

### Reglas de Escala Tipográfica
1. **Badges / Micro-etiquetas:** `text-[10px]` o `text-[11px]`, `font-bold`, `tracking-wider`, `uppercase`.
2. **Encabezados de Sección:** `text-xs font-bold tracking-[0.2em] uppercase text-[#475569]`.
3. **Títulos de Módulo:** `text-base` o `text-lg font-extrabold text-[#0F172A]`.
4. **Métricas KPI:** `text-2xl` o `text-3xl font-black text-[#0F172A] tracking-tight`.
5. **Cuerpo de Tabla / Texto:** `text-xs text-[#1E293B] font-medium`.

---

## 5. Arquitectura del Layout (Estructura de Pantallas)

```
┌────────────────────────────────────────────────────────────────────────┐
│ Top Header Bar: Logo/Emblema + Título + Status Conexión + Botón Logout │
├────────────────────────────────────────────────────────────────────────┤
│ Navigation Track: [.neu-nav-track]                                     │
│  [ Dashboard ]  [ Citas (3) ]  [ Leads ]  [ Contenido ]  [ Ajustes ]   │
├────────────────────────────────────────────────────────────────────────┤
│ Scrollable Main Viewport (flex-1 overflow-y-auto p-6 md:p-8):          │
│                                                                        │
│  ┌─ KPI Grid (4 Columnas) ──────────────────────────────────────────┐  │
│  │  [Citas Hoy]      [Pendientes]     [Leads Activos]  [Tarifa Base]│  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                        │
│  ┌─ Search & Filter Bar ────────────────────────────────────────────┐  │
│  │  [Buscar... .neu-inset]   [Filtro Estado]    [+ Nuevo Registro]  │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                        │
│  ┌─ Main Content Card (.neu-card) ──────────────────────────────────┐  │
│  │  - Tabla / Listado de Registros con estados y acciones           │  │
│  │  - O Formulario de Configuración en Grid de 2 columnas           │  │
│  └──────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────────┘
```

### Contenedor Principal (Fullscreen No-Scroll de Ventana)
```html
<div className="min-h-screen text-[#1E293B] font-sans flex flex-col antialiased bg-cover bg-center bg-fixed bg-no-repeat"
     style={{ backgroundImage: "url('/marble-bg.jpg')" }}>
  {/* Header */}
  <header className="px-6 py-4 bg-[#EAEDF2]/80 backdrop-blur-md border-b border-[#CBD5E1] flex items-center justify-between shrink-0">
    ...
  </header>

  {/* Sub-Header con barra de tabs */}
  <nav className="px-5 py-2.5 bg-[#EAEDF2]/75 backdrop-blur-md border-b border-[#CBD5E1] overflow-x-auto flex items-center gap-2 shrink-0">
    <div className="flex items-center gap-1.5 neu-nav-track p-1.5 rounded-2xl border border-[#CBD5E1]">
      {/* Botones de Tab */}
    </div>
  </nav>

  {/* Contenido scrolleable */}
  <main className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
    ...
  </main>
</div>
```

---

## 6. Especificación de Componentes Clave

### A. Botón de Navegación (Tabs)
- **Inactivo:** `text-[#475569] hover:text-[#0F172A] px-3.5 py-1.5 rounded-xl text-xs font-semibold`
- **Activo:** `neu-flat text-[#0F172A] font-bold border border-[#94A3B8] shadow-sm px-3.5 py-1.5 rounded-xl text-xs`

```jsx
<button
  type="button"
  onClick={() => setActiveTab('tickets')}
  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs transition-all ${
    activeTab === 'tickets'
      ? 'neu-flat text-[#0F172A] font-bold border border-[#94A3B8] shadow-sm'
      : 'text-[#475569] hover:text-[#0F172A]'
  }`}
>
  <Calendar className="w-3.5 h-3.5" />
  <span>Citas</span>
</button>
```

### B. Tarjeta de Métrica (KPI Stat Card)
```jsx
<div className="neu-card p-5 rounded-3xl space-y-2 border border-[#CBD5E1]">
  <div className="flex items-center justify-between">
    <span className="text-[11px] font-bold text-[#475569] uppercase tracking-wider">
      Citas Pendientes
    </span>
    <div className="w-8 h-8 rounded-xl neu-flat flex items-center justify-center text-[#92400E]">
      <Clock className="w-4 h-4" />
    </div>
  </div>
  <div className="text-3xl font-black text-[#0F172A] tracking-tight">
    12
  </div>
  <p className="text-[11px] text-[#64748B] font-medium">
    Requieren confirmación vía WhatsApp
  </p>
</div>
```

### C. Input de Formulario o Buscador
```jsx
<div className="space-y-1.5 text-left">
  <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider pl-1">
    Nombre Completo
  </label>
  <input
    type="text"
    placeholder="Ej: Oliver Manaure"
    className="w-full neu-inset rounded-2xl px-4 py-3 text-sm text-[#0F172A] placeholder-[#64748B] focus:outline-none border border-[#CBD5E1] transition-all"
  />
</div>
```

### D. Botón de Acción Principal (Call-to-Action)
```jsx
<button
  type="button"
  className="neu-btn px-5 py-2.5 rounded-2xl text-xs font-bold text-[#0F172A] hover:text-[#7E22CE] uppercase tracking-wider flex items-center gap-2 border border-[#CBD5E1] active:scale-98"
>
  <Save className="w-3.5 h-3.5 text-[#7E22CE]" />
  <span>Guardar Cambios</span>
</button>
```

### E. Badges de Estado (Pills)
- **Confirmado / Éxito:** `px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#DCFCE7] text-[#166534] border border-[#86EFAC]`
- **Pendiente / Alerta:** `px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FEF3C7] text-[#92400E] border border-[#FCD34D]`
- **Cancelado / Eliminado:** `px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FFE4E6] text-[#9F1239] border border-[#FDA4AF]`

### F. Modal o Diálogo de Edición
```jsx
<div className="fixed inset-0 z-50 bg-[#0F172A]/40 backdrop-blur-sm flex items-center justify-center p-4">
  <div className="neu-card w-full max-w-lg rounded-3xl p-6 sm:p-7 space-y-5 border border-[#CBD5E1] shadow-2xl">
    <div className="flex items-center justify-between border-b border-[#CBD5E1] pb-4">
      <h3 className="text-base font-extrabold text-[#0F172A]">Editar Registro</h3>
      <button className="w-8 h-8 rounded-xl neu-btn flex items-center justify-center text-[#475569] hover:text-[#0F172A]">
        <X className="w-4 h-4" />
      </button>
    </div>
    {/* Contenido del formulario */}
  </div>
</div>
```

---

## 7. Checklist para Implementar en Otra Página

1. **Copiar las clases `.neu-*`** en el archivo CSS global del nuevo proyecto.
2. **Definir la fuente Kanit / Inter** en `index.html` o vía Google Fonts.
3. **Usar el radio de bordes característico:** `rounded-2xl` para inputs, botones y badges; `rounded-3xl` para tarjetas y modales.
4. **Respetar la doble luz y sombra:** No sustituir las sombras por sombras oscuras unidireccionales de Tailwind estándar (`shadow-md`), pues se pierde el relieve táctil del Soft UI.
5. **Mantener bordes delgados de definición (`border border-[#CBD5E1]`):** Son el ancla que garantiza contraste y profesionalismo sobre pantallas móviles y monitores OLED.
