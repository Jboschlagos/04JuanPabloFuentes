// ============================================================
//  teatro.js — Renderiza las secciones de Teatro
//  Lee DATA.actuacion y DATA.direccion desde data.js
// ============================================================

function renderTeatro() {
    renderActuacion();
    renderDireccion();
}

// ─── ACTUACIÓN ────────────────────────────────────────────
function renderActuacion() {
    const contenedor = document.getElementById("grid-actuacion");
    if (!contenedor) return;

    if (!DATA.actuacion || DATA.actuacion.length === 0) {
        contenedor.innerHTML = `<p class="sin-datos">Sin obras registradas.</p>`;
        return;
    }

    contenedor.innerHTML = DATA.actuacion
        .sort((a, b) => b.año - a.año)
        .map(
            (obra) => `
      <article class="obra-card">
        <div class="obra-imagen">
          <img
            src="${obra.imagen || "assets/img/placeholder.jpg"}"
            alt="${obra.obra}"
            onerror="this.src='assets/img/placeholder.jpg'"
          />
          ${obra.video ? `<a href="${obra.video}" target="_blank" class="obra-play" aria-label="Ver video">▶</a>` : ""}
        </div>
        <div class="obra-info">
          <span class="obra-año">${obra.año}</span>
          <h3 class="obra-titulo">${obra.obra}</h3>
          <p class="obra-rol"><em>${obra.rol}</em></p>
          <p class="obra-meta">${obra.compania} · Dir. ${obra.direccion}</p>
          <p class="obra-descripcion">${obra.descripcion}</p>
        </div>
      </article>
    `
        )
        .join("");
}

// ─── DIRECCIÓN ────────────────────────────────────────────
function renderDireccion() {
    const contenedor = document.getElementById("grid-direccion");
    if (!contenedor) return;

    if (!DATA.direccion || DATA.direccion.length === 0) {
        contenedor.innerHTML = `<p class="sin-datos">Sin montajes registrados.</p>`;
        return;
    }

    contenedor.innerHTML = DATA.direccion
        .sort((a, b) => b.año - a.año)
        .map(
            (montaje) => `
      <article class="obra-card direccion">
        <div class="obra-imagen">
          <img
            src="${montaje.imagen || "assets/img/placeholder.jpg"}"
            alt="${montaje.obra}"
            onerror="this.src='assets/img/placeholder.jpg'"
          />
          ${montaje.video ? `<a href="${montaje.video}" target="_blank" class="obra-play" aria-label="Ver video">▶</a>` : ""}
        </div>
        <div class="obra-info">
          <span class="obra-año">${montaje.año}</span>
          <h3 class="obra-titulo">${montaje.obra}</h3>
          <p class="obra-meta">${montaje.compania} · ${montaje.espacio}</p>
          <p class="obra-descripcion">${montaje.descripcion}</p>
        </div>
      </article>
    `
        )
        .join("");
}