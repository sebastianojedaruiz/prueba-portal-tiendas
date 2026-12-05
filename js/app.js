'use strict';

// ============================================================
// Estado global
// ============================================================
let map;
let activeId = null;
const markers = {};

// ============================================================
// Arranque
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initMap();
  buildCityFilter();
  renderCards(TIENDAS);
  updateCounts(TIENDAS.length);

  document.getElementById('city-select').addEventListener('change', onFilterChange);
  document.getElementById('reset-btn').addEventListener('click', resetFilter);
  initMobileTabs();
});

// ============================================================
// Mapa (Leaflet + OpenStreetMap — sin API key)
// ============================================================
function initMap() {
  map = L.map('map', {
    center: [5.5, -74.5],
    zoom: 6,
    zoomControl: true,
  });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
    maxZoom: 19,
  }).addTo(map);

  TIENDAS.forEach(addMarker);
  fitMapToStores(TIENDAS);
}

function addMarker(tienda) {
  const marker = L.marker([tienda.lat, tienda.lng], {
    icon: buildIcon(tienda, false),
    title: tienda.nombre,
    alt: tienda.nombre,
  });

  marker.bindPopup(buildPopupHtml(tienda), { maxWidth: 240 });

  marker.on('click', () => {
    selectStore(tienda.id, false);
  });

  marker.addTo(map);
  markers[tienda.id] = marker;
}

function buildIcon(tienda, selected) {
  const classes = ['map-pin'];
  if (tienda.coordsAprox) classes.push('approx');
  if (selected) classes.push('selected');

  return L.divIcon({
    html: `<div class="${classes.join(' ')}"></div>`,
    className: '',
    iconSize:   [18, 18],
    iconAnchor: [9, 18],
    popupAnchor:[0, -20],
  });
}

function buildPopupHtml(t) {
  const url = getMapsUrl(t);
  return `
    <div class="popup-name">${esc(t.nombre)}</div>
    <div class="popup-city">${esc(t.ciudad)}</div>
    <div class="popup-addr">${esc(t.direccion)}</div>
    <a href="${url}"
       target="_blank"
       rel="noopener noreferrer"
       class="popup-llegar">
      <svg viewBox="0 0 16 16" fill="currentColor" width="12" height="12" aria-hidden="true">
        <path d="M14.5 8.5 9 14 7.6 12.6l3.6-3.6H1.5V7h9.7L7.6 3.4 9 2l5.5 5.5z"/>
      </svg>
      Cómo llegar
    </a>
    ${t.coordsAprox
      ? '<div class="popup-approx-note">⚠ Ubicación aproximada en el mapa. La ruta se calcula por dirección.</div>'
      : ''}
  `;
}

function fitMapToStores(tiendas) {
  if (!tiendas.length) return;
  const bounds = L.latLngBounds(tiendas.map(t => [t.lat, t.lng]));
  map.fitBounds(bounds, { padding: [60, 60], maxZoom: 13 });
}

// ============================================================
// Filtro de ciudades
// ============================================================
function buildCityFilter() {
  const sel = document.getElementById('city-select');
  const cities = [...new Set(TIENDAS.map(t => t.ciudad))].sort();

  cities.forEach(city => {
    const opt = document.createElement('option');
    opt.value = city;
    opt.textContent = city;
    sel.appendChild(opt);
  });
}

function onFilterChange(e) {
  applyFilter(e.target.value);
}

function resetFilter() {
  document.getElementById('city-select').value = '';
  applyFilter('');
}

function applyFilter(city) {
  const visible = city
    ? TIENDAS.filter(t => t.ciudad === city)
    : TIENDAS;

  // Actualizar lista
  renderCards(visible);
  updateCounts(visible.length);

  // Actualizar marcadores en mapa
  TIENDAS.forEach(t => {
    const inView = !city || t.ciudad === city;
    if (inView) {
      if (!map.hasLayer(markers[t.id])) markers[t.id].addTo(map);
    } else {
      if (map.hasLayer(markers[t.id])) map.removeLayer(markers[t.id]);
    }
  });

  // Ajustar zoom al subconjunto
  if (visible.length) fitMapToStores(visible);

  // Si la tienda activa ya no está visible, limpiar selección
  if (activeId && !visible.find(t => t.id === activeId)) {
    activeId = null;
  }
}

// ============================================================
// Tarjetas de tienda
// ============================================================
function renderCards(tiendas) {
  const list  = document.getElementById('store-list');
  const empty = document.getElementById('list-empty');

  list.innerHTML = '';

  if (!tiendas.length) {
    empty.hidden = false;
    return;
  }

  empty.hidden = true;

  tiendas.forEach(t => {
    const li = document.createElement('li');
    li.className = 'store-card' + (t.id === activeId ? ' active' : '');
    li.dataset.id = t.id;
    li.setAttribute('tabindex', '0');
    li.setAttribute('role', 'listitem');
    li.setAttribute('aria-label', `Tienda ${esc(t.nombre)}, ${esc(t.ciudad)}`);

    const mapsUrl = getMapsUrl(t);

    // innerHTML es seguro porque todos los valores pasan por esc()
    // y las URLs se construyen desde datos numéricos o encodeURIComponent
    li.innerHTML = `
      <div class="card-header">
        <span class="card-name">${esc(t.nombre)}</span>
        <span class="city-chip">${esc(t.ciudad)}</span>
      </div>

      <div class="card-address">
        <svg viewBox="0 0 16 16" fill="none" width="13" height="13" aria-hidden="true">
          <path d="M8 1C5.24 1 3 3.24 3 6c0 4.25 5 9 5 9s5-4.75 5-9c0-2.76-2.24-5-5-5zm0 7a2 2 0 110-4 2 2 0 010 4z"
                fill="#6B6D71"/>
        </svg>
        ${esc(t.direccion)}
      </div>

      <div class="card-horario">
        <svg viewBox="0 0 16 16" fill="none" width="13" height="13" aria-hidden="true">
          <circle cx="8" cy="8" r="6.5" stroke="#6B6D71" stroke-width="1.2"/>
          <path d="M8 5v3.2l2 1.6" stroke="#6B6D71" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        ${esc(t.horario)}
      </div>

      ${t.observaciones
        ? `<div class="card-obs">${esc(t.observaciones)}</div>`
        : ''}

      ${t.coordsAprox
        ? `<div class="card-approx">⚠ Ubicación en mapa aproximada</div>`
        : ''}

      <div class="card-footer">
        <a href="tel:${encodeURIComponent(t.telefono)}"
           class="card-phone"
           aria-label="Llamar al ${esc(t.telefono)}">
          <svg viewBox="0 0 16 16" fill="none" width="13" height="13" aria-hidden="true">
            <path d="M3 2h3l1 2.5-1.5 1.5a8 8 0 004.5 4.5L11.5 9 14 10v3a1 1 0 01-1 1C6 14 2 10 2 3a1 1 0 011-1z"
                  stroke="#6B6D71" stroke-width="1.2"/>
          </svg>
          ${esc(t.telefono)}
        </a>

        <a href="${mapsUrl}"
           target="_blank"
           rel="noopener noreferrer"
           class="btn-llegar"
           aria-label="Cómo llegar a ${esc(t.nombre)}">
          <svg viewBox="0 0 16 16" fill="currentColor" width="14" height="14" aria-hidden="true">
            <path d="M14.5 8.5 9 14 7.6 12.6l3.6-3.6H1.5V7h9.7L7.6 3.4 9 2l5.5 5.5z"/>
          </svg>
          Cómo llegar
        </a>
      </div>
    `;

    // Clic en la tarjeta (no en los links internos) → seleccionar en mapa
    li.addEventListener('click', e => {
      if (e.target.closest('a')) return;
      selectStore(t.id, true);
    });

    li.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectStore(t.id, true);
      }
    });

    list.appendChild(li);
  });
}

// ============================================================
// Selección de tienda (sincroniza lista ↔ mapa)
// ============================================================
function selectStore(id, panToMap) {
  // Deseleccionar anterior
  if (activeId) {
    const prevCard = document.querySelector(`.store-card[data-id="${activeId}"]`);
    if (prevCard) prevCard.classList.remove('active');

    const prevT = TIENDAS.find(t => t.id === activeId);
    if (prevT && markers[activeId]) {
      markers[activeId].setIcon(buildIcon(prevT, false));
    }
  }

  activeId = id;
  const tienda = TIENDAS.find(t => t.id === id);
  if (!tienda) return;

  // Resaltar tarjeta y hacer scroll
  const card = document.querySelector(`.store-card[data-id="${id}"]`);
  if (card) {
    card.classList.add('active');
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // Resaltar marcador en mapa
  if (markers[id]) {
    markers[id].setIcon(buildIcon(tienda, true));
    if (panToMap) {
      map.setView([tienda.lat, tienda.lng], 15, { animate: true });
      markers[id].openPopup();
    }
  }
}

// ============================================================
// Contadores
// ============================================================
function updateCounts(n) {
  ['store-count', 'list-count', 'mobile-count'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = n;
  });
}

// ============================================================
// Tabs móvil
// ============================================================
function initMobileTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const targetPanel = btn.dataset.panel;
      const mapPane  = document.getElementById('map-pane');
      const listPane = document.getElementById('list-pane');

      mapPane.classList.toggle('hidden',  targetPanel !== 'map-pane');
      listPane.classList.toggle('hidden', targetPanel !== 'list-pane');

      if (targetPanel === 'map-pane') {
        setTimeout(() => map.invalidateSize(), 150);
      }
    });
  });
}

// ============================================================
// Helpers
// ============================================================

/** URL de Google Maps para navegación hasta la tienda */
function getMapsUrl(t) {
  if (t.coordsAprox) {
    // Tienda sin coordenadas verificadas: dirigir por dirección
    const q = encodeURIComponent(`${t.direccion}, ${t.ciudad}, ${t.pais}`);
    return `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${t.lat},${t.lng}`;
}

/** Escape HTML mínimo para evitar XSS al insertar datos en innerHTML */
function esc(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
