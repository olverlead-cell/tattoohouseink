# Francisco.art — Arquitectura Desacoplada y Segura de Producción

Este proyecto está dividido en dos proyectos y carpetas completamente independientes bajo una arquitectura de microservicios / JAMstack desacoplada:

```
├── frontend/               # 🌐 SITIO WEB PÚBLICO (React 19 + Vite + Tailwind CSS)
│   ├── src/                # Exclusivamente landing page, portafolio, cotizador y citas
│   ├── vite.config.ts      # Proxy de desarrollo y bundling optimizado
│   ├── package.json        # Dependencias de cliente público
│   └── README.md           # Guía completa del frontend
│
├── backend/                # 🛡️ API REST + PANEL CMS INTEGRADO Y PROTEGIDO
│   ├── cms/                # Código fuente de la interfaz del CMS (React + Tailwind)
│   ├── dist-cms/           # Interfaz CMS compilada (servida protegida en /admin)
│   ├── data.json           # Base de datos persistente (transacciones atómicas)
│   ├── server.ts           # Servidor Express, CORS, API REST y servidor de /admin
│   ├── ecosystem.config.cjs# Configuración para PM2 en producción
│   ├── package.json        # Dependencias y scripts del backend
│   └── README.md           # Guía completa del backend
│
└── server.ts               # Servidor unificado para vista previa y desarrollo local
```

---

## 🔒 Principio de Seguridad: Blindaje del CMS

1. **Frontend Público (`frontend/`):**
   - No contiene código administrativo, rutas ocultas de CMS, contraseñas ni endpoints de gestión.
   - Consume los datos del backend mediante peticiones HTTP asíncronas apuntando a `VITE_API_URL`.
   - Se puede compilar y desplegar con máxima seguridad en Vercel, Netlify o Cloudflare Pages.

2. **Backend + CMS Integrado (`backend/`):**
   - El panel de administración del CMS se compila en `backend/dist-cms/` y se sirve directamente desde el backend en la ruta `http://localhost:4000/admin`.
   - Al desplegarlo en un VPS (ej. Ubuntu con PM2 y Nginx), el puerto 4000 y la ruta `/admin` pueden mantenerse privados, protegidos tras un túnel VPN o autenticación por token, manteniéndolos 100% ocultos e inaccesibles para el público general.

---

## 🚀 Guía de Compilación y Ejecución

### Opción 1: Entorno Frontend (Sitio Público)
```bash
cd frontend
npm install

# Iniciar servidor de desarrollo (Puerto 5173)
npm run dev

# Compilar para producción (genera frontend/dist/)
npm run build
```
Configuración en `frontend/.env`:
```env
VITE_API_URL=http://localhost:4000
```

### Opción 2: Entorno Backend (API REST + CMS Integrado)
```bash
cd backend
npm install

# Compilar la interfaz del CMS integrado (genera backend/dist-cms/)
npm run build:cms

# Iniciar servidor backend en desarrollo (Puerto 4000)
npm run dev

# O iniciar con PM2 en producción
pm2 start ecosystem.config.cjs
```
- **API REST Pública:** `http://localhost:4000` (Healthcheck: `/health`)
- **Panel Administrativo CMS:** `http://localhost:4000/admin` (o `/cms`)

### Opción 3: Scripts de Raíz (Monorepo Convenience)
- `npm run dev:backend`: Arranca el backend en el puerto 4000.
- `npm run dev:frontend`: Arranca el frontend en el puerto 5173.
- `npm run build:cms`: Compila el CMS integrado en `backend/dist-cms`.
- `npm run build:frontend`: Compila el sitio público en `frontend/dist`.
- `npm run dev`: Modo unificado para vista previa rápida (Puerto 3000).

---

## 🌐 Comunicación y Políticas de CORS
- El backend en `backend/server.ts` utiliza `cors()` con soporte completo para `GET, POST, PUT, PATCH, DELETE, OPTIONS`.
- Permite los encabezados: `Content-Type, Authorization, X-Requested-With, Accept`.
- La variable `CORS_ORIGIN` en el backend puede configurarse con dominios específicos (ej. `https://francisco.art,https://mi-dominio.com`) o `*` en desarrollo.
"# tattoohouseink" 
