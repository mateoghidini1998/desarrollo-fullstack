# PC Components E-commerce API

API Backend para un ecommerce de componentes de PC desarrollada con Express.js, TypeScript y PostgreSQL.

## Tecnologías

- **Node.js** + **Express.js** - Framework web
- **TypeScript** - Tipado estático
- **PostgreSQL** - Base de datos
- **TypeORM** - ORM
- **JWT** - Autenticación
- **bcryptjs** - Hash de contraseñas
- **express-validator** - Validación de datos

## Arquitectura

El proyecto sigue una arquitectura en capas (Clean Architecture simplificada):

```
src/
├── config/          # Configuraciones (DB, env)
├── entities/        # Entidades de TypeORM
├── repositories/    # Capa de acceso a datos
├── services/        # Lógica de negocio
├── controllers/     # Controladores HTTP
├── middlewares/     # Middlewares (auth, validación, errores)
├── routes/          # Definición de rutas
├── types/           # Tipos e interfaces TypeScript
├── utils/           # Utilidades
└── index.ts         # Entry point
```

## Requisitos

- Node.js 18+
- PostgreSQL 14+

## Instalación

1. Clonar el repositorio

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno:
```bash
cp .env.example .env
```

4. Editar `.env` con tus configuraciones:
```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=tu_password
DB_NAME=pc_ecommerce

JWT_SECRET=tu_secreto_super_seguro
JWT_EXPIRES_IN=7d
```

5. Crear la base de datos en PostgreSQL:
```sql
CREATE DATABASE pc_ecommerce;
```

6. Iniciar en modo desarrollo:
```bash
npm run dev
```

## Scripts

- `npm run dev` - Iniciar en modo desarrollo con hot reload
- `npm run build` - Compilar TypeScript
- `npm start` - Iniciar en producción
- `npm run migration:generate` - Generar migraciones
- `npm run migration:run` - Ejecutar migraciones

## Documentación API

La API cuenta con documentación interactiva generada con Swagger/OpenAPI.

### Acceder a la Documentación

1. Inicia el servidor: `npm run dev`
2. Abre tu navegador en: `http://localhost:3000/api-docs`
3. También puedes acceder al JSON: `http://localhost:3000/swagger.json`

### Características de la Documentación

- **Interfaz Interactiva**: Prueba los endpoints directamente desde el navegador
- **Esquemas de Datos**: Modelos detallados de requests y responses
- **Autenticación**: Soporte para JWT tokens
- **Ejemplos**: Bodies de ejemplo para todos los endpoints
- **Códigos de Estado**: Documentación de respuestas exitosas y errores

### Colección de Postman

También incluimos una colección completa de Postman con todos los endpoints configurados:
- Archivo: `PC-Components-Ecommerce-API.postman_collection.json`
- Importa el archivo en Postman para testing completo

## Endpoints API

Base URL: `http://localhost:3000/api/v1`

### Autenticación

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/auth/register` | Registrar usuario |
| POST | `/auth/login` | Iniciar sesión |
| GET | `/auth/profile` | Obtener perfil (auth) |
| PATCH | `/auth/profile` | Actualizar perfil (auth) |
| PATCH | `/auth/change-password` | Cambiar contraseña (auth) |

### Categorías

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/categories` | Listar categorías |
| GET | `/categories/:id` | Obtener categoría por ID |
| GET | `/categories/slug/:slug` | Obtener categoría por slug |
| POST | `/categories` | Crear categoría (admin) |
| PATCH | `/categories/:id` | Actualizar categoría (admin) |
| PATCH | `/categories/:id/toggle-active` | Activar/desactivar (admin) |
| DELETE | `/categories/:id` | Eliminar categoría (admin) |

### Productos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/products` | Listar productos (con filtros) |
| GET | `/products/featured` | Productos destacados |
| GET | `/products/:id` | Obtener producto por ID |
| GET | `/products/slug/:slug` | Obtener producto por slug |
| POST | `/products` | Crear producto (admin) |
| PATCH | `/products/:id` | Actualizar producto (admin) |
| PATCH | `/products/:id/stock` | Actualizar stock (admin) |
| PATCH | `/products/:id/toggle-active` | Activar/desactivar (admin) |
| PATCH | `/products/:id/toggle-featured` | Destacar/quitar destacado (admin) |
| DELETE | `/products/:id` | Eliminar producto (admin) |

**Filtros de productos:**
- `categoryId` - Filtrar por categoría
- `minPrice`, `maxPrice` - Rango de precio
- `brand` - Filtrar por marca
- `inStock` - Solo con stock (true/false)
- `isFeatured` - Solo destacados (true/false)
- `search` - Búsqueda por nombre/descripción
- `page`, `limit` - Paginación
- `sortBy`, `sortOrder` - Ordenamiento

### Pedidos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/orders` | Crear pedido (auth) |
| GET | `/orders/my-orders` | Mis pedidos (auth) |
| GET | `/orders/:id` | Obtener pedido (auth) |
| GET | `/orders/number/:orderNumber` | Buscar por número (auth) |
| PATCH | `/orders/:id/cancel` | Cancelar pedido (auth) |

### Administración

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/admin/orders` | Listar todos los pedidos |
| GET | `/admin/orders/:id` | Obtener pedido |
| PATCH | `/admin/orders/:id/status` | Actualizar estado |
| PATCH | `/admin/orders/:id/cancel` | Cancelar pedido |
| GET | `/admin/users` | Listar usuarios |
| GET | `/admin/users/:id` | Obtener usuario |
| PATCH | `/admin/users/:id/role` | Cambiar rol |
| PATCH | `/admin/users/:id/toggle-active` | Activar/desactivar |
| DELETE | `/admin/users/:id` | Eliminar usuario |

## Ejemplos de uso

### Registrar usuario
```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Juan",
    "lastName": "García",
    "email": "juan@email.com",
    "password": "password123"
  }'
```

### Iniciar sesión
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "juan@email.com",
    "password": "password123"
  }'
```

### Crear categoría (admin)
```bash
curl -X POST http://localhost:3000/api/v1/categories \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "name": "Procesadores",
    "description": "CPUs para computadoras"
  }'
```

### Crear producto (admin)
```bash
curl -X POST http://localhost:3000/api/v1/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "name": "AMD Ryzen 9 7950X",
    "description": "Procesador de 16 núcleos y 32 hilos",
    "price": 549.99,
    "stock": 50,
    "brand": "AMD",
    "categoryId": "<category-uuid>",
    "specifications": {
      "cores": 16,
      "threads": 32,
      "base_clock": "4.5 GHz",
      "boost_clock": "5.7 GHz"
    }
  }'
```

### Crear pedido
```bash
curl -X POST http://localhost:3000/api/v1/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "items": [
      { "productId": "<product-uuid>", "quantity": 1 }
    ],
    "shippingAddress": "Calle Principal 123",
    "shippingCity": "Madrid",
    "shippingPostalCode": "28001",
    "shippingCountry": "España"
  }'
```

## Categorías sugeridas para PC Components

- Procesadores (CPUs)
- Tarjetas Gráficas (GPUs)
- Placas Base (Motherboards)
- Memoria RAM
- Almacenamiento (SSDs, HDDs)
- Fuentes de Poder (PSUs)
- Gabinetes (Cases)
- Refrigeración (Coolers)
- Periféricos
- Monitores

## Respuestas de la API

### Éxito
```json
{
  "success": true,
  "message": "Operación exitosa",
  "data": { ... }
}
```

### Error
```json
{
  "success": false,
  "message": "Descripción del error",
  "errors": [ ... ]
}
```

## Roles de usuario

- **customer**: Usuario estándar, puede comprar productos
- **admin**: Administrador, acceso completo al sistema

## Licencia

ISC
