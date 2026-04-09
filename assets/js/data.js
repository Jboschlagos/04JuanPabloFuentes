// ============================================================
//  data.js — Fuente única de datos para Juan Pablo Fuentes
//  Actualiza solo este archivo para modificar el contenido
// ============================================================

const DATA = {
    // ─── PERSONA ──────────────────────────────────────────────
    persona: {
        nombre: "Juan Pablo Fuentes",
        titulo: "Actor · Director · Investigador",
        descripcion:
            "Artista escénico e investigador académico. Su trabajo transita entre las tablas y el aula, entre el cuerpo en escena y la escritura crítica sobre teatro.",
        email: "contacto@juanpablofuentes.cl",
        redes: {
            instagram: "https://instagram.com/",
            linkedin: "https://linkedin.com/in/",
            academia: "https://www.academia.edu/",
        },
    },

    // ─── TEATRO > ACTUACIÓN ───────────────────────────────────
    actuacion: [
        {
            id: "act-01",
            obra: "Nombre de la obra",
            rol: "Personaje principal",
            compania: "Compañía o Teatro",
            direccion: "Director/a",
            año: 2024,
            descripcion:
                "Breve descripción de la obra y del trabajo actoral desarrollado.",
            imagen: "assets/img/teatro/actuacion-01.jpg",
            video: "", // URL YouTube/Vimeo opcional
        },
        {
            id: "act-02",
            obra: "Nombre de la obra",
            rol: "Rol",
            compania: "Compañía",
            direccion: "Director/a",
            año: 2023,
            descripcion: "Descripción del montaje.",
            imagen: "assets/img/teatro/actuacion-02.jpg",
            video: "",
        },
    ],

    // ─── TEATRO > DIRECCIÓN ───────────────────────────────────
    direccion: [
        {
            id: "dir-01",
            obra: "Nombre del montaje",
            compania: "Elenco / Compañía",
            espacio: "Teatro o sala",
            año: 2024,
            descripcion: "Nota de dirección y concepto escénico del montaje.",
            imagen: "assets/img/teatro/direccion-01.jpg",
            video: "",
        },
        {
            id: "dir-02",
            obra: "Nombre del montaje",
            compania: "Elenco / Compañía",
            espacio: "Teatro o sala",
            año: 2022,
            descripcion: "Nota de dirección.",
            imagen: "assets/img/teatro/direccion-02.jpg",
            video: "",
        },
    ],

    // ─── ACADEMIA > DOCENCIA ──────────────────────────────────
    docencia: {
        instituciones: [
            {
                nombre: "Universidad / Instituto",
                cargo: "Profesor de Teatro",
                area: "Departamento o Facultad",
                desde: 2020,
                hasta: null, // null = actualidad
                cursos: ["Nombre del curso", "Actuación I", "Taller de dirección"],
            },
            {
                nombre: "Otra Institución",
                cargo: "Docente Adjunto",
                area: "Departamento",
                desde: 2018,
                hasta: 2021,
                cursos: ["Semiótica teatral", "Historia del teatro"],
            },
        ],
    },

    // ─── ACADEMIA > INVESTIGACIÓN ─────────────────────────────
    investigacion: {
        lineas: [
            "Dramaturgias contemporáneas latinoamericanas",
            "Pedagogías teatrales",
            "Teatro y memoria",
        ],
        publicaciones: [
            {
                id: "pub-01",
                tipo: "articulo", // articulo | libro | capitulo | ponencia
                titulo: "Título del artículo de investigación",
                revista: "Revista de Arte y Cultura",
                año: 2024,
                doi: "",
                resumen:
                    "Resumen breve del artículo y sus principales contribuciones al campo.",
                url: "",
                pdf: "",
            },
            {
                id: "pub-02",
                tipo: "libro",
                titulo: "Título del libro",
                editorial: "Editorial Universitaria",
                año: 2023,
                isbn: "",
                resumen: "Descripción del libro.",
                url: "",
                pdf: "",
            },
            {
                id: "pub-03",
                tipo: "ponencia",
                titulo: "Título de la ponencia",
                evento: "Congreso Internacional de Teatro",
                año: 2023,
                resumen: "Resumen de la ponencia.",
                url: "",
                pdf: "",
            },
        ],
        proyectos: [
            {
                titulo: "Nombre del proyecto",
                financiamiento: "FONDECYT / ANID",
                codigo: "000000",
                rol: "Investigador principal",
                periodo: "2023–2025",
                descripcion: "Descripción del proyecto de investigación.",
            },
        ],
    },

    // ─── PRENSA ───────────────────────────────────────────────
    prensa: [
        {
            id: "pre-01",
            medio: "La Tercera / El Mercurio / etc.",
            titulo: "Titular de la nota o entrevista",
            fecha: "2024-06-01",
            url: "https://",
            tipo: "entrevista", // entrevista | reseña | nota
        },
    ],
};