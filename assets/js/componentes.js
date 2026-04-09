// ============================================================
//  componentes.js — Router SPA + carga de fragmentos HTML
//  Patrón: hash-based routing sin framework
// ============================================================

// ─── Rutas disponibles ────────────────────────────────────
const RUTAS = {
    "": { componente: "componentes/home.html", init: null },
    home: { componente: "componentes/home.html", init: null },
    teatro: { componente: "componentes/teatro.html", init: "renderTeatro" },
    academia: { componente: "componentes/academia.html", init: "renderAcademia" },
    bio: { componente: "componentes/bio.html", init: null },
    prensa: { componente: "componentes/prensa.html", init: "renderPrensa" },
    contacto: { componente: "componentes/contacto.html", init: null },
};

// ─── Cargar fragmento HTML en un contenedor ───────────────
async function cargarComponente(contenedorId, ruta) {
    try {
        const res = await fetch(ruta);
        if (!res.ok) throw new Error(`No se pudo cargar: ${ruta}`);
        const html = await res.text();
        document.getElementById(contenedorId).innerHTML = html;
    } catch (err) {
        console.error(err);
    }
}

// ─── Router principal ─────────────────────────────────────
async function router() {
    const hash = window.location.hash.replace("#", "").trim();
    const ruta = RUTAS[hash] || RUTAS[""];

    // Cargar contenido dinámico
    await cargarComponente("contenido", ruta.componente);

    // Marcar enlace activo en navbar
    document.querySelectorAll(".nav-link").forEach((el) => {
        el.classList.toggle("active", el.getAttribute("href") === `#${hash}`);
    });

    // Ejecutar función de render si la ruta lo requiere
    if (ruta.init && typeof window[ruta.init] === "function") {
        window[ruta.init]();
    }

    // Scroll al top al cambiar de sección
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ─── Bootstrap de la app ──────────────────────────────────
async function initApp() {
    // Montar componentes permanentes
    await cargarComponente("navbar-container", "componentes/navbar.html");
    await cargarComponente("footer-container", "componentes/footer.html");

    // Primera carga según hash actual
    router();
}

// ─── Escuchar cambios de hash ─────────────────────────────
window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", initApp);