# Juan Pablo Fuentes — Sitio Web Oficial

Sitio web personal de **Juan Pablo Fuentes**, actor, director e investigador teatral.
Desarrollado como SPA (Single Page Application) en HTML/CSS/JS vanilla, sin frameworks.

---

## Arquitectura

```
/
├── index.html                    ← Shell único de la SPA
│
├── componentes/
│   ├── navbar.html               ← Navegación fija con dropdowns
│   ├── footer.html               ← Pie de página
│   ├── home.html                 ← Hero + acceso a las dos áreas
│   ├── teatro.html               ← Tabs: Actuación / Dirección
│   ├── academia.html             ← Tabs: Publicaciones / Docencia / Proyectos
│   ├── bio.html                  ← Fotografía + texto + formación + CV
│   ├── prensa.html               ← Grid de notas y entrevistas
│   └── contacto.html             ← Info + formulario
│
└── assets/
    ├── css/
    │   ├── style.css             ← Variables globales, navbar, footer, tabs, layout
    │   ├── home.css              ← Hero principal
    │   ├── teatro.css            ← Cards de obras
    │   ├── academia.css          ← Publicaciones, timeline docencia, proyectos
    │   ├── bio.css               ← Layout de biografía
    │   ├── prensa.css            ← Grid de prensa
    │   └── contacto.css          ← Formulario
    │
    ├── js/
    │   ├── data.js               ← ⭐ FUENTE ÚNICA DE DATOS (editar aquí)
    │   ├── componentes.js        ← Router SPA
    │   ├── teatro.js             ← renderActuacion() + renderDireccion()
    │   └── academia.js           ← renderPublicaciones() + renderDocencia() + renderProyectos() + renderPrensa()
    │
    ├── img/
    │   ├── teatro/               ← Fotografías de obras
    │   └── jpf-retrato.jpg       ← Retrato para la biografía
    └── docs/
        └── cv-jpfuentes.pdf      ← CV descargable
```

---

## Cómo actualizar el contenido

**Solo hay que editar `assets/js/data.js`.**

Ese archivo contiene toda la información del sitio organizada en objetos:

| Clave                              | Qué contiene                                          |
| ---------------------------------- | ----------------------------------------------------- |
| `DATA.persona`                     | Nombre, título, email, redes sociales                 |
| `DATA.actuacion`                   | Obras como actor (nombre, rol, compañía, año, imagen) |
| `DATA.direccion`                   | Montajes dirigidos                                    |
| `DATA.docencia`                    | Instituciones, cargos, cursos                         |
| `DATA.investigacion.publicaciones` | Artículos, libros, capítulos, ponencias               |
| `DATA.investigacion.proyectos`     | Proyectos con financiamiento                          |
| `DATA.prensa`                      | Notas, entrevistas y reseñas en medios                |

---

## Cómo añadir una obra nueva

En `data.js`, dentro del array `actuacion` o `direccion`:

```js
{
  id: "act-03",              // ID único
  obra: "Título de la obra",
  rol: "Nombre del personaje",
  compania: "Compañía",
  direccion: "Nombre del/la director/a",
  año: 2025,
  descripcion: "Breve descripción del trabajo.",
  imagen: "assets/img/teatro/nombre-imagen.jpg",
  video: "https://youtube.com/..."   // opcional
}
```

---

## Despliegue

Archivos estáticos, compatible con:

- **GitHub Pages** (gratis, desde el repositorio)
- **Netlify** (drag & drop de la carpeta)
- **Vercel** (import desde GitHub)

> ⚠️ El router usa `fetch()` para cargar los componentes HTML.
> Para desarrollo local, usar un servidor local (Live Server en VS Code, o `python -m http.server 8080`).

---

## Tecnologías

| Capa           | Herramienta                                          |
| -------------- | ---------------------------------------------------- |
| Maquetado      | HTML5 semántico                                      |
| Estilos        | CSS3 con custom properties nativas                   |
| Componentes UI | Bootstrap 5.3 (grid, navbar responsive)              |
| Lógica         | JavaScript ES6+ vanilla — sin frameworks             |
| Tipografía     | Cormorant Garamond · DM Mono — Google Fonts          |
| Despliegue     | Archivos estáticos — GitHub Pages / Netlify / Vercel |

---

_Desarrollado por Reducido | Estudio Web — 2026_
