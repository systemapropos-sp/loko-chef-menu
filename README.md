# Loko Chef - Menu Digital

[![PWA](https://img.shields.io/badge/PWA-Ready-green)](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
[![Responsive](https://img.shields.io/badge/Responsive-100%25-blue)](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> Menu digital PWA moderno y profesional para **Loko Chef - Authentic Mexican Food** en Kingston, PA.
> Incluye menu escaneable por QR, panel de administracion, y modo TV para televisores.

---

## Features

### Menu Publico (PWA)
- **100% Responsive** - Funciona en cualquier dispositivo
- **QR Code** - Clientes escanean y ven el menu instantaneamente
- **42 platos** organizados en **14 categorias**
- **18 imagenes** profesionales de platos
- **Buscador** de platos en tiempo real
- **PWA** - Instalable en iOS/Android
- **Logo profesional** integrado

### Panel de Administracion (`/admin`)
- **Login** protegido para administradores
- **CRUD Platos** - Crear, editar, eliminar platos
- **CRUD Categorias** - Gestionar categorias del menu
- **TV Mode** - Configurar que se muestra en los televisores
- **QR Code** - Generar y descargar codigo QR

### TV Mode (Digital Signage)
- **Diseño profesional** para televisores 16:9
- **Rotacion automatica** entre categorias
- **Texto grande** legible a distancia
- **Sidebar** con logo e info del restaurante
- **Barra de progreso** indicando tiempo
- **Configurable** desde el admin

---

## Tech Stack

| Tecnologia | Uso |
|-----------|-----|
| HTML5 + CSS3 | Estructura y estilos |
| Vanilla JavaScript | Logica de la aplicacion |
| PWA | Service Worker + Manifest |
| Supabase (opcional) | Base de datos, Auth, Storage |

---

## Estructura del Proyecto

```
loko-chef-menu/
├── index.html              # Aplicacion principal (todo en uno)
├── manifest.json           # PWA manifest
├── sw.js                   # Service Worker
├── README.md               # Este archivo
├── assets/
│   ├── logo.png            # Logo principal
│   ├── logo-white.png      # Logo para fondos oscuros
│   ├── tacos.jpg           # Imagenes de platos
│   ├── burrito.jpg
│   ├── quesadilla.jpg
│   ├── nachos.jpg
│   ├── enchiladas.jpg
│   ├── fajitas.jpg
│   ├── chimichanga.jpg
│   ├── wings.jpg
│   ├── salad.jpg
│   ├── tres-leches.jpg
│   ├── churros.jpg
│   ├── torta.jpg
│   ├── empanadas.jpg
│   ├── burger.jpg
│   ├── soup.jpg
│   ├── beverages.jpg
│   ├── guacamole.jpg
│   └── flan.jpg
├── icon-72x72.png          # Iconos PWA
├── icon-96x96.png
├── icon-128x128.png
├── icon-144x144.png
├── icon-152x152.png
├── icon-192x192.png
├── icon-384x384.png
├── icon-512x512.png
└── docs/
    └── SUPABASE_SETUP.md   # Guia de configuracion Supabase
```

---

## URLs

| Ruta | Descripcion |
|------|-------------|
| `/` | Menu publico (PWA) |
| `/?tv=1` | TV Mode para televisores |
| `/admin` | Login del administrador |
| `/admin` > Dashboard | Panel de administracion |

---

## Configuracion Supabase (Opcional)

Para conectar con Supabase y habilitar edicion en tiempo real:

1. Crear proyecto en [supabase.com](https://supabase.com)
2. Crear tablas: `categories`, `menu_items`, `admin_users`
3. Crear bucket: `menu-images`
4. Configurar Auth (Email provider)
5. Agregar credenciales al archivo `index.html`

Ver guia completa en `docs/SUPABASE_SETUP.md`.

---

## Instalacion Local

```bash
# Clonar repositorio
git clone https://github.com/tuusuario/loko-chef-menu.git
cd loko-chef-menu

# Servir localmente (cualquiera de estas opciones)
python3 -m http.server 3000
npx serve .
php -S localhost:3000
```

Abrir [http://localhost:3000](http://localhost:3000)

---

## Deploy

### Opcion 1: Static Hosting (Netlify, Vercel, etc.)
1. Subir carpeta `dist/` al hosting
2. Listo - funciona instantaneamente

### Opcion 2: Servidor propio
1. Subir todos los archivos al servidor
2. Asegurarse que el dominio apunte al directorio

---

## Uso del TV Mode

### En los televisores:
1. Abre un navegador en cada TV
2. Ve a: `https://tudominio.com/?tv=1`
3. El menu rotara automaticamente entre categorias

### Desde el Admin:
1. Ve a `/admin` y haz login
2. Click en la pestana **TV Mode**
3. Configura:
   - Tiempo de rotacion entre categorias
   - Qué categorias mostrar/ocultar
4. Click **Ver en Pantalla Completa**

---

## Personalizacion

### Cambiar logo
Reemplaza `assets/logo.png` y `assets/logo-white.png` con tu propio logo.

### Cambiar colores
Edita las variables CSS en el `<style>` del `index.html`:
```css
--primary: #1a3a1a;   /* Verde */
--accent: #c41e3a;    /* Rojo */
--bg: #FFF9F0;        /* Fondo */
```

### Agregar platos
Edita el array `MENU_ITEMS` en `index.html`.

### Agregar categorias
Edita el array `CATEGORIES` en `index.html`.

---

## Capturas de Pantalla

### Menu Publico
Menu digital responsive con imagenes, buscador y QR.

### TV Mode
Vista profesional optimizada para televisores con rotacion automatica.

### Panel Admin
CRUD completo para platos, categorias y configuracion TV.

---

## License

MIT License - Loko Chef 2024

---

**Loko Chef - Authentic Mexican Food**
17-19 East Union St, Kingston, PA 18704
Phone: 570-763-9962
