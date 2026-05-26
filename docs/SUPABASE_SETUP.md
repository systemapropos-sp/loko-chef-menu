# Loko Chef - Configuracion de Supabase

## 1. Crear Proyecto en Supabase

1. Ve a [https://app.supabase.com](https://app.supabase.com) y crea una cuenta
2. Crea un nuevo proyecto
3. Guarda la **Project URL** y la **anon public API key**

## 2. Configurar Variables de Entorno

Edita el archivo `.env` en la raiz del proyecto:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key-aqui
```

Reemplaza con los valores de tu proyecto Supabase.

## 3. Crear Tablas en Supabase

Ve al SQL Editor en Supabase y ejecuta:

```sql
-- Tabla de categorias
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de platos
CREATE TABLE menu_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category_id UUID REFERENCES categories(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL DEFAULT 0,
  image_url TEXT,
  is_available BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de usuarios admin
CREATE TABLE admin_users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de info del restaurante
CREATE TABLE restaurant_info (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL DEFAULT 'Loko Chef',
  tagline TEXT DEFAULT 'Authentic Mexican Food',
  phone TEXT,
  address TEXT,
  website TEXT,
  hours TEXT,
  logo_url TEXT,
  primary_color TEXT DEFAULT '#1a3a1a',
  secondary_color TEXT DEFAULT '#c41e3a',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 4. Crear Bucket de Storage

1. Ve a **Storage** en el dashboard de Supabase
2. Crea un nuevo bucket llamado `menu-images`
3. Configura las politicas de acceso publico para lectura

### Politicas de Storage (SQL Editor):

```sql
-- Permitir lectura publica
CREATE POLICY "Public Read" ON storage.objects
  FOR SELECT USING (bucket_id = 'menu-images');

-- Permitir escritura a usuarios autenticados
CREATE POLICY "Authenticated Upload" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'menu-images' AND auth.role() = 'authenticated'
  );

-- Permitir borrado a usuarios autenticados
CREATE POLICY "Authenticated Delete" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'menu-images' AND auth.role() = 'authenticated'
  );
```

## 5. Configurar Autenticacion

1. Ve a **Authentication > Providers** en Supabase
2. Asegurate de que **Email provider** este habilitado
3. Configura las redirecciones en **Authentication > URL Configuration**:
   - Site URL: `https://tu-dominio.com/`
   - Additional redirect URLs: `https://tu-dominio.com/admin/dashboard`

## 6. Crear Usuario Admin

1. Ve a **Authentication > Users** en Supabase
2. Click en **Add user** o **Invite user**
3. Ingresa el email y password del administrador
4. Ve al SQL Editor y ejecuta:

```sql
-- Reemplaza con el UUID del usuario creado y su email
INSERT INTO admin_users (user_id, email)
VALUES ('UUID_DEL_USUARIO_AQUI', 'admin@lokochef.com');
```

## 7. Insertar Datos Iniciales

```sql
-- Insertar categorias
INSERT INTO categories (name, description, sort_order) VALUES
('Loko Favorites', 'Our signature dishes', 1),
('Appetizers', 'Start your meal right', 2),
('Mexican Handhelds', 'Traditional flavors', 3),
('Burritos', 'Rice, beans, sour cream & cheese', 4),
('Quesadillas', 'Grilled flour tortillas with melted cheese', 5),
('Specialty Plates', 'Served with rice & beans', 6),
('Salads', 'Fresh and healthy options', 7),
('Soups/Sides', 'Complement your meal', 8),
('Burgers', 'Served with fries', 9),
('Wraps', 'With French fries', 10),
('Vegetarian', 'Meat-free options', 11),
('Kids', 'For our little amigos', 12),
('Desserts', 'Sweet endings', 13),
('Beverages', 'Drinks to refresh', 14);

-- Insertar info del restaurante
INSERT INTO restaurant_info (name, tagline, phone, address, website, hours)
VALUES (
  'Loko Chef',
  'Authentic Mexican Food',
  '570-763-9962',
  '17-19 East Union St, Kingston, PA 18704',
  'www.lokochefpa.com',
  'Monday - Saturday: 11AM-9PM'
);
```

## 8. Desplegar

```bash
npm run build
```

Luego sube la carpeta `dist/` a tu hosting o usa el deploy del panel.

## Estructura del Proyecto

```
src/
  components/      # Componentes UI
  hooks/           # Hooks personalizados
    useSupabase.ts # Operaciones CRUD con Supabase
  lib/             # Utilidades
    supabase.ts    # Cliente de Supabase
  pages/           # Paginas
    MenuPage.tsx   # Menu publico (PWA)
    AdminPage.tsx  # Panel de administracion
    LoginPage.tsx  # Login para admin
  store/           # Estado global
    useMenuStore.ts
    useAuthStore.ts
  types/           # Tipos TypeScript
    index.ts
    database.ts
public/
  assets/          # Imagenes de platos
  manifest.json    # PWA manifest
  sw.js            # Service Worker
  icon-*.png       # Iconos PWA
```

## URLs

- **Menu publico**: `/`
- **Login Admin**: `/admin`
- **Dashboard Admin**: `/admin/dashboard`

## Funcionalidades del Admin

- **Platos**: Crear, editar, eliminar platos con imagen, precio, descripcion
- **Categorias**: Crear, editar, eliminar categorias
- **Imagenes**: Subida a Supabase Storage
- **QR**: Descargar codigo QR del menu
- **Disponibilidad**: Toggle para marcar platos como disponibles/no disponibles
