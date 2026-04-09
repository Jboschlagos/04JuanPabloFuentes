// ============================================================
//  academia.js — Renderiza las secciones de Academia
//  Lee DATA.docencia y DATA.investigacion desde data.js
// ============================================================

function renderAcademia() {
    renderPublicaciones();
    renderDocencia();
    renderProyectos();
}

// ─── PUBLICACIONES ────────────────────────────────────────
function renderPublicaciones() {
    const contenedor = document.getElementById("lista-publicaciones");
    if (!contenedor) return;

    const pubs = DATA.investigacion?.publicaciones || [];

    if (pubs.length === 0) {
        contenedor.innerHTML = `<p class="sin-datos">Sin publicaciones registradas.</p>`;
        return;
    }

    // Agrupar por tipo
    const tipos = {
        libro: { label: "Libros", items: [] },
        articulo: { label: "Artículos", items: [] },
        capitulo: { label: "Capítulos de libro", items: [] },
        ponencia: { label: "Ponencias", items: [] },
    };

    pubs.forEach((p) => {
        if (tipos[p.tipo]) tipos[p.tipo].items.push(p);
    });

    contenedor.innerHTML = Object.values(tipos)
        .filter((grupo) => grupo.items.length > 0)
        .map(
            (grupo) => `
      <section class="pub-grupo">
        <h3 class="pub-tipo-label">${grupo.label}</h3>
        <ul class="pub-lista">
          ${grupo.items
                    .sort((a, b) => b.año - a.año)
                    .map(
                        (p) => `
            <li class="pub-item">
              <span class="pub-año">${p.año}</span>
              <div class="pub-contenido">
                <p class="pub-titulo">${p.titulo}</p>
                <p class="pub-fuente">${p.revista || p.editorial || p.evento || ""}</p>
                ${p.resumen ? `<p class="pub-resumen">${p.resumen}</p>` : ""}
                <div class="pub-enlaces">
                  ${p.url ? `<a href="${p.url}" target="_blank" class="pub-link">Ver publicación →</a>` : ""}
                  ${p.pdf ? `<a href="${p.pdf}" target="_blank" class="pub-link pdf">Descargar PDF</a>` : ""}
                  ${p.doi ? `<span class="pub-doi">DOI: ${p.doi}</span>` : ""}
                </div>
              </div>
            </li>
          `
                    )
                    .join("")}
        </ul>
      </section>
    `
        )
        .join("");
}

// ─── DOCENCIA ─────────────────────────────────────────────
function renderDocencia() {
    const contenedor = document.getElementById("lista-docencia");
    if (!contenedor) return;

    const instituciones = DATA.docencia?.instituciones || [];

    if (instituciones.length === 0) {
        contenedor.innerHTML = `<p class="sin-datos">Sin registros de docencia.</p>`;
        return;
    }

    contenedor.innerHTML = instituciones
        .map(
            (inst) => `
      <div class="docencia-item">
        <div class="docencia-periodo">${inst.desde}${inst.hasta ? `–${inst.hasta}` : "–presente"}</div>
        <div class="docencia-detalle">
          <h4 class="docencia-cargo">${inst.cargo}</h4>
          <p class="docencia-institucion">${inst.nombre}</p>
          <p class="docencia-area">${inst.area}</p>
          ${inst.cursos?.length
                    ? `<ul class="docencia-cursos">
              ${inst.cursos.map((c) => `<li>${c}</li>`).join("")}
            </ul>`
                    : ""
                }
        </div>
      </div>
    `
        )
        .join("");
}

// ─── PROYECTOS DE INVESTIGACIÓN ───────────────────────────
function renderProyectos() {
    const contenedor = document.getElementById("lista-proyectos");
    if (!contenedor) return;

    const proyectos = DATA.investigacion?.proyectos || [];

    if (proyectos.length === 0) {
        contenedor.innerHTML = `<p class="sin-datos">Sin proyectos registrados.</p>`;
        return;
    }

    contenedor.innerHTML = proyectos
        .map(
            (p) => `
      <div class="proyecto-item">
        <div class="proyecto-header">
          <h4 class="proyecto-titulo">${p.titulo}</h4>
          <span class="proyecto-periodo">${p.periodo}</span>
        </div>
        <p class="proyecto-meta">${p.financiamiento} · ${p.rol}</p>
        ${p.codigo ? `<p class="proyecto-codigo">Código: ${p.codigo}</p>` : ""}
        <p class="proyecto-descripcion">${p.descripcion}</p>
      </div>
    `
        )
        .join("");
}

// ─── PRENSA ───────────────────────────────────────────────
function renderPrensa() {
    const contenedor = document.getElementById("lista-prensa");
    if (!contenedor) return;

    const prensa = DATA.prensa || [];

    if (prensa.length === 0) {
        contenedor.innerHTML = `<p class="sin-datos">Sin registros de prensa.</p>`;
        return;
    }

    contenedor.innerHTML = prensa
        .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
        .map(
            (item) => `
      <a href="${item.url}" target="_blank" class="prensa-item">
        <div class="prensa-meta">
          <span class="prensa-tipo">${item.tipo}</span>
          <span class="prensa-fecha">${formatearFecha(item.fecha)}</span>
        </div>
        <p class="prensa-titulo">${item.titulo}</p>
        <p class="prensa-medio">${item.medio}</p>
      </a>
    `
        )
        .join("");
}

function formatearFecha(fechaISO) {
    const [año, mes, dia] = fechaISO.split("-");
    const meses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
    return `${parseInt(dia)} ${meses[parseInt(mes) - 1]} ${año}`;
}