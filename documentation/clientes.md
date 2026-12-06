# Manual: agregar logos de clientes

La sección **Clientes** muestra una cinta de logos que se desplaza sola. Este manual explica cómo agregar, cambiar o quitar clientes.

## Archivos que intervienen

| Archivo | Para qué sirve |
|---|---|
| `public/clientes/` | Carpeta donde se guardan las imágenes de los logos. |
| `src/data/site.js` | Lista `clients`: qué clientes aparecen y en qué orden. |
| `src/components/Clients.jsx` | Diseño de la sección. Normalmente no hace falta tocarlo. |

## Agregar un cliente nuevo

### 1. Preparar el logo

- **Formato:** PNG, SVG, JPG o WEBP. Lo ideal es **SVG** o un **PNG de buena resolución** (al menos 400 px de ancho).
- **Fondo:** blanco o transparente. Los logos se muestran sobre una tarjeta blanca.
- **Recorte:** deja poco margen alrededor del logo, para que se vea grande dentro de la tarjeta.
- Si usas una captura de pantalla, recórtala justo al borde del logo.

### 2. Guardar la imagen

Guarda el archivo en `public/clientes/`. El nombre debe ir en minúsculas, sin espacios, tildes ni ñ. Usa guiones para separar palabras.

| Nombre correcto | Nombre incorrecto |
|---|---|
| `aroma-brumoso.png` | `Captura de pantalla 2026-12-05.png` |
| `cafe-la-montana.svg` | `Café La Montaña.svg` |

Los espacios y caracteres especiales en el nombre pueden hacer que la imagen no cargue en GitHub Pages.

### 3. Registrar el cliente

Abre `src/data/site.js` y busca la lista `clients`. Agrega una línea por cliente:

```js
export const clients = [
  { name: 'Aroma Brumoso', logo: 'clientes/aroma-brumoso.png' },
  { name: 'Café La Montaña', logo: 'clientes/cafe-la-montana.svg' },
]
```

- `name`: nombre del cliente. Se usa como texto alternativo de la imagen (accesibilidad y SEO). Aquí sí se pueden usar tildes y espacios.
- `logo`: ruta del archivo **dentro de `public/`**, sin la palabra `public` y sin `/` al inicio.

El orden de la lista es el orden en que aparecen los logos en la cinta.

### 4. Revisar el resultado

```bash
npm run dev
```

Abre http://localhost:5173 y baja hasta la sección **Clientes**. Los cambios se ven al guardar el archivo.

## Espacios de ejemplo ("Tu marca aquí")

Una entrada **sin** `logo` se muestra como un espacio vacío con borde punteado:

```js
{ name: 'Tu marca aquí' },
```

Sirven de relleno mientras haya pocos clientes. Cuando tengas suficientes logos reales, borra esas líneas.

## Quitar un cliente

1. Borra su línea de la lista `clients` en `src/data/site.js`.
2. Borra su imagen de `public/clientes/`.

## Cómo funciona la cinta

- La lista se repite automáticamente hasta tener al menos 10 logos por vuelta, para que no queden huecos en pantallas anchas. Con un solo cliente también funciona.
- Este mínimo se cambia en `MIN_PER_LOOP`, al inicio de `src/components/Clients.jsx`.
- La cinta se pausa al pasar el mouse por encima.
- La velocidad se define en `--animate-marquee` en `src/index.css`. Por defecto es `30s` por vuelta: un número mayor la hace más lenta.

## Publicar los cambios

1. Trabaja en la rama `develop` y haz commit de la imagen y de `src/data/site.js`:

   ```bash
   git add public/clientes src/data/site.js
   git commit -m "feat: agregar logo de <cliente>"
   ```

2. Cuando esté listo, fusiona `develop` en `main` y sube `main`. El workflow de GitHub Actions publica el sitio.

## Problemas comunes

| Problema | Causa probable | Solución |
|---|---|---|
| El logo no aparece y se ve el nombre del cliente | La ruta en `logo` no coincide con el archivo | Revisa mayúsculas, extensión (`.png` y `.PNG` no son iguales) y que no empiece con `/` ni con `public/` |
| El logo se ve borroso | La imagen es muy pequeña | Usa una versión más grande o SVG |
| El logo se ve muy pequeño dentro de la tarjeta | La imagen tiene mucho margen blanco | Recórtala al borde del logo |
| Se ve un recuadro de otro color dentro de la tarjeta | El fondo del logo no es blanco ni transparente | Usa una versión con fondo transparente |
