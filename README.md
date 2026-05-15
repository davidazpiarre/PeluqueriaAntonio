# Peluquería Antonio Comín — Sitio Web

Sitio web profesional para **Peluquería Antonio Comín**, salón unisex en Zaragoza, España.

## Estructura del Proyecto

```
proyecto-peluqueria/
├── package.json          # Dependencias y scripts npm
├── index.html            # Página de Inicio
├── galeria.html          # Nuestro Trabajo (galería)
├── contacto.html         # Horario & Contacto
├── css/
│   └── styles.css        # Todos los estilos
├── js/
│   └── main.js           # JavaScript funcional
├── images/               # Carpeta para imágenes locales
└── README.md             # Este archivo
```

## Instalación y Ejecución

### Requisitos
- [Node.js](https://nodejs.org/) v16 o superior
- npm (incluido con Node.js)

### Pasos

```bash
# 1. Entra en el directorio del proyecto
cd "Peluqueria Antonio Comin"

# 2. Instala las dependencias
npm install

# 3. Inicia el servidor de desarrollo
npm run dev
```

El sitio se abrirá automáticamente en `http://localhost:3000`.  
Browser-sync recargará la página automáticamente al detectar cambios en HTML, CSS o JS.

## Páginas

| Archivo | URL | Descripción |
|---------|-----|-------------|
| `index.html` | `/` | Inicio: hero, servicios, testimonios, CTA Booksy |
| `galeria.html` | `/galeria.html` | Galería con filtros y lightbox |
| `contacto.html` | `/contacto.html` | Horario, mapa, formulario de contacto |

## Funcionalidades

- **Header fijo** con transición transparente → sólido al hacer scroll
- **Menú hamburguesa** responsive para móvil
- **Scroll reveal** — animaciones al entrar en viewport (IntersectionObserver)
- **Galería con filtros** por categoría (Cortes, Color, Tratamientos, Novias, Barbería)
- **Lightbox** con navegación teclado (←→ Esc) para ver imágenes en grande
- **Formulario de contacto** con validación en tiempo real
- **Horario dinámico** — resalta automáticamente el día actual
- **Contador animado** de años de experiencia
- **Integración Booksy** — botones de reserva en header, inicio y CTA

## Personalización

### Datos del salón
Busca y reemplaza estos valores en los 3 archivos HTML:

| Placeholder | Descripción |
|-------------|-------------|
| `Antonio Comín` | Nombre del propietario/salón |
| `Calle de Alfonso I, 14` | Dirección |
| `50001 Zaragoza` | CP y ciudad |
| `976 00 00 00` | Teléfono |
| `info@antoniocomin.es` | Email |
| `tu-salon-placeholder` | Slug de Booksy |
| `34600000000` | Número WhatsApp (sin +) |

### Booksy
Reemplaza el enlace placeholder con tu URL real de Booksy:
```html
href="https://booksy.com/es-es/tu-salon-placeholder"
```

### Mapa Google Maps
En `contacto.html`, sustituye el `src` del `<iframe>` con el embed real de tu ubicación:
1. Abre [Google Maps](https://maps.google.com)
2. Busca tu dirección
3. Comparte → Insertar mapa → Copia el código `<iframe>`
4. Pega el `src` en el iframe existente

### Redes sociales
Reemplaza los `href="#"` en los botones de Instagram y Facebook con tus URLs reales.

### Imágenes
Las imágenes actuales son placeholders de Unsplash. Para usar imágenes propias:
1. Coloca tus fotos en la carpeta `images/`
2. Reemplaza las URLs de Unsplash por rutas locales: `src="images/mi-foto.jpg"`

### Colores
Edita las variables CSS en `css/styles.css`:
```css
:root {
  --gold:       #C9A84C;  /* Color dorado principal */
  --gold-light: #E5C97A;  /* Dorado claro */
  --gold-dark:  #A07830;  /* Dorado oscuro */
  --black:      #111111;  /* Negro */
}
```

## Dependencias

| Paquete | Versión | Uso |
|---------|---------|-----|
| `browser-sync` | ^3.0.2 | Servidor de desarrollo con live reload |

**CDNs externas (sin instalación):**
- [Google Fonts](https://fonts.google.com/) — Playfair Display, Lato
- [Font Awesome 6.5](https://fontawesome.com/) — Iconos SVG
