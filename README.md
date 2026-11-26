# Pacific Surf School — Sitio Web

Sitio oficial de Pacific Surf School en Playa Barranquito, Lima, Perú.
Landing multilingüe (ES / EN / DE) + panel de administración (`/mvba`)
para gestionar la agenda, alumnos y paquetes. Construido con Vite (frontend)
y Express (backend), desplegado en Railway.

## 🚀 Scripts

```bash
npm install            # instala dependencias
npm run dev            # Vite dev server en http://localhost:3000
npm run build          # build de producción (salida en dist/)
npm run preview        # vista previa del build
npm start              # arranca el servidor Express (sirve dist/)
```

> Para correr el servidor en local, crea un archivo `.env` en la raíz con:
>
> ```env
> PORT=3000
> ADMIN_PASSWORD=tu-clave-segura
> ```
>
> Si `ADMIN_PASSWORD` no está definida, el login del panel admin responde 503
> (nunca se acepta una clave por defecto).

## 📁 Estructura

```
/
├── index.html          # Landing principal (entrada de Vite)
├── mvba.html / mvba.js / mvba.css   # Panel admin (/mvba)
├── app.js              # Lógica de la landing (modal, animaciones, i18n)
├── styles.css          # Estilos (Estilo D "Pop Escolar")
├── i18n.js             # Diccionario ES/EN/DE
├── server.js           # API Express + DB JSON simple
├── vite.config.js      # Build (entradas: main + mvba)
├── railway.json        # Config de despliegue (Railway)
├── public/             # Assets estáticos (favicon, páginas legales, robots, sitemap)
├── img/                # Imágenes del sitio
└── data/               # DB local (db.json) — gitignored, contiene datos sensibles
```

## 🌐 Rutas del servidor

- `/`        → landing
- `/mvba`    → panel de administración (clave compartida)
- `/api/reservas` → reserva pública desde el modal de la web
- `/api/admin/*`  → endpoints del panel (requieren token Bearer)

## 📱 Contacto

- WhatsApp: +51 915 168 620
- Instagram: @pacific_surfschool
- Facebook: Pacific Surf School
- Ubicación: Playa Barranquito, Lima

## 📝 Notas

- Las imágenes de partners (Camden) se cargan desde CDN externo; el CTA
  de la sección Camden fue retirado.
- La seguridad del panel admin depende de `ADMIN_PASSWORD` en el entorno;
  no se acepta clave por defecto.
- `data/` y `.env` están en `.gitignore` (contienen datos sensibles).
