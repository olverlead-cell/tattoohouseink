# Plan de Ejecución: CMS Headless & Backend API (francisco.art)

Plan revisado para ejecutar **únicamente sobre este proyecto**, consolidándolo como el **CMS Headless y Servidor API central** para el estudio de tatuajes francisco.art, sin importar ni recrear la landing page en este repositorio.

---

## Decisiones Confirmadas

> [!IMPORTANT]
> **Alcance Exclusivo del Proyecto**:
> 1. **No se creará ni importará la Landing Page en este proyecto**: La landing page vive en tu otro repositorio independiente y se mantendrá desacoplada.
> 2. **Este proyecto es 100% el CMS y Backend API**: Se enfoca en la gestión de contenidos, captura de citas, leads, configuración del cotizador y entrega de datos vía API REST con CORS habilitado.
> 3. **Alineación con tus requerimientos visuales**:
>    - **Estilos de tatuaje**: Sin tags, sin subtítulos y sin descripciones en el formulario de edición (solo nombre, multiplicador e imagen).
>    - **Galería de proyectos**: Sin categorías ni técnicas en el formulario de edición; soporte completo para cargar y visualizar hasta 5 imágenes secundarias en la ventana emergente/modal.
>    - **Textura de fondo de mármol**: Ya integrada en el CMS.
>    - **Términos unificados**: "Citas", "Leads", "Texto y Redes", y eliminación de siglas CRUD.

---

## 1. Visión y Arquitectura de la Solución

Este proyecto opera como un **Headless CMS autónomo** que expone una API REST pública para que cualquier cliente externo (tu landing page en el VPS) consuma datos y registre citas y leads en tiempo real.

```
┌────────────────────────────────────────────────────────────────────────┐
│                          SERVIDOR PRIVADO (VPS)                        │
│                                                                        │
│   ┌────────────────────────────────────────────────────────────────┐   │
│   │               NGINX PROXY INVERSO / PUERTOS 80 & 443           │   │
│   └───────────────┬────────────────────────────────┬───────────────┘   │
│                   │                                │                   │
│                   ▼                                ▼                   │
│   ┌───────────────────────────────┐  peticiones    ┌─────────────────┐ │
│   │    LANDING PAGE EXTERNA       │ ─────────────> │  ESTE PROYECTO  │ │
│   │ (Tu otro proyecto separado)   │   /api/*       │    (CMS & API)  │ │
│   │                               │                │   Puerto 3000   │ │
│   │ - Muestra galería y estilos   │                │                 │ │
│   │ - Cotizador interactivo       │                │ • Express API   │ │
│   │ - Formulario de cita/WhatsApp │                │ • Panel CMS     │ │
│   └───────────────────────────────┘                │ • data.json     │ │
│                                                    └─────────────────┘ │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Lo Que Haremos en Este Proyecto (Paso a Paso)

### Paso 1: Perfeccionar los Formularios y Modales en el CMS
- **Módulo de Estilos de Tatuaje**:
  - Asegurar que al crear o editar un estilo solo se soliciten: **Nombre**, **Multiplicador de precio** e **Imagen de portada**.
  - Ocultar de forma definitiva subtítulos, tags y descripciones.
- **Módulo de Galería de Proyectos**:
  - Eliminar los campos de categorías y técnicas en la edición y visualización.
  - Habilitar y pulir el apartado para agregar y editar hasta **5 imágenes secundarias** por proyecto.
  - Ajustar el modal de visualización rápida para que el carrusel muestre la foto principal y las 5 secundarias con navegación fluida.

### Paso 2: Blindar y Verificar la API Pública para Clientes Externos
El backend en `server.ts` ya cuenta con soporte CORS completo (`Access-Control-Allow-Origin: *`). Verificaremos y optimizaremos los endpoints para la landing:
1. `GET /api/content`: Devuelve la información pública (ajustes del estudio, redes sociales, horarios, estilos y proyectos del portafolio con sus imágenes secundarias).
2. `POST /api/tickets`: Recibe solicitudes de cita desde la landing, valida los datos, genera el ID de ticket (ej. `#TKT-1052`) y lo ubica en la pestaña **Citas** del CMS.
3. `POST /api/leads`: Recibe altas de suscriptores o correos de clientes y los guarda en la pestaña **Leads**.
4. `GET /api/calculator-pricing`: Provee los precios base y multiplicadores para que el cotizador de la landing siempre coincida con lo configurado en el CMS.

### Paso 3: Documentación y Archivo de Configuración para tu VPS
Generaremos un archivo dentro del proyecto (`docs/GUIA_DESPLIEGUE_VPS.md`):
- Archivo de configuración de **Nginx** listo para copiar y pegar (con configuración para el CMS y para tu landing externa).
- Script de arranque con **PM2** para que el backend nunca se caiga.
- Explicación de cómo configurar la variable de entorno en tu landing (`VITE_API_URL`) para apuntar al backend de este CMS.
- Procedimiento para backups de `data.json`.

---

## 3. Estado de la Verificación

Al finalizar los ajustes en el código de este CMS:
- Se ejecutará `compile_applet` y `lint_applet` para garantizar que la compilación sea limpia (0 errores).
- Se reiniciará el servidor de desarrollo (`restart_dev_server`) para verificar la persistencia y respuesta fluida.
