# Mara Castro — Portfolio

## Stack
- React 18
- Framer Motion (animaciones)
- react-scroll (navegación suave)
- Google Fonts: Syne + DM Sans

## Estructura
```
src/
├── components/
│   ├── Navbar.jsx
│   └── Footer.jsx
├── sections/
│   ├── Hero.jsx
│   ├── Servicios.jsx
│   ├── Proyectos.jsx
│   ├── Sobre.jsx
│   └── Contacto.jsx
├── styles/
│   └── globals.css
├── App.jsx
└── index.js
```

## Cómo correrlo

```bash
npm install
npm start
```

## Para hacer build y subir a GoDaddy

```bash
npm run build
```

Esto genera una carpeta `/build`. Sube el **contenido** de esa carpeta (no la carpeta en sí) a la raíz de tu hosting en GoDaddy vía File Manager o FTP.

## Personalizar

### Cambiar colores
Edita las variables en `src/styles/globals.css` (sección `:root`).

### Agregar proyectos reales
Edita el array `projects` en `src/sections/Proyectos.jsx`.
- Reemplaza `gradient` por una imagen: usa `backgroundImage: 'url(/images/proyecto1.jpg)'`
- Coloca las imágenes en `public/images/`

### Conectar el formulario de contacto
En `src/sections/Contacto.jsx`, reemplaza la función `handleSubmit` con:

**Opción A — Formspree (gratis):**
```js
const response = await fetch('https://formspree.io/f/TU_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form),
});
if (response.ok) setSent(true);
```

**Opción B — EmailJS (gratis):**
Instala `emailjs-com` y sigue su documentación.

### Agregar tu foto
En `src/sections/Sobre.jsx`, reemplaza el placeholder con:
```jsx
<img src="/images/mara.jpg" alt="Mara Castro" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius-lg)' }} />
```

### Actualizar links de redes sociales
En `src/sections/Contacto.jsx`, edita el array de socials con tus URLs reales.

## Subir a GoDaddy (Hosting compartido)

1. `npm run build`
2. Abre File Manager en tu cPanel de GoDaddy
3. Navega a `public_html`
4. Sube todo el contenido de `/build`
5. Listo ✓
