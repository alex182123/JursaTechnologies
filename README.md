# Jursa Technologies

Sitio web (demo) del emprendimiento Jursa Technologies. Hecho con React, Vite y Tailwind CSS v4.

## Desarrollo

```bash
npm install
npm run dev      # servidor local en http://localhost:5173
npm run build    # genera el sitio estático en dist/
npm run preview  # sirve el build localmente
```

## Estructura

- `src/data/site.js`: textos, servicios y datos de contacto (editar aquí primero).
- `src/components/`: una sección por componente (Navbar, Hero, Services, About, Process, Contact, Footer).
- `src/index.css`: tema de Tailwind (colores y fuentes).

## Ramas

- `main`: versión estable. Cada push publica el sitio.
- `develop`: trabajo en curso. Se fusiona a `main` cuando está listo.

## Publicar en GitHub Pages

1. Crear el repositorio en GitHub y subir ambas ramas.
2. En el repo: **Settings > Pages > Source = GitHub Actions**.
3. Hacer push a `main`. El workflow `.github/workflows/deploy.yml` construye y publica.

## Formulario de contacto

GitHub Pages no tiene backend. El formulario abre el cliente de correo con el mensaje prellenado.
Para recibir envíos directos, conectar un servicio como Formspree o EmailJS.

## Documentación

- [Agregar logos de clientes](documentation/clientes.md)
