# FullStack Ecommerce

Tienda completa compuesta por tres proyectos:

| Carpeta | Descripción |
|---|---|
| [`api`](api) | API REST con Express, Drizzle, PostgreSQL y Stripe |
| [`ecom-dashboard`](ecom-dashboard) | Panel de administración con Next.js |
| [`ecommerce-mobile`](ecommerce-mobile) | Tienda móvil con Expo y React Native |

## Puesta en marcha

Requiere Node.js y una base de datos PostgreSQL. Ejecuta `npm install` en cada carpeta.

1. **API:** copia `api/.env.example` a `api/.env` y completa los valores. Con una base de datos vacía, ejecuta `npm run db:migrate` y luego `npm run dev`.
2. **Panel:** copia `ecom-dashboard/.env.example` a `ecom-dashboard/.env` y ejecuta `npm run dev`.
3. **App móvil:** copia `ecommerce-mobile/.env.template` a `ecommerce-mobile/.env`, usa la IP de tu equipo y el puerto de la API (`3001`), y ejecuta `npm start`.

Si las tablas ya existen porque se crearon con `drizzle-kit push`, no ejecutes `db:migrate` sobre esa base de datos.
