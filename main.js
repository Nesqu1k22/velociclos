'use strict';

/* ============================================
   FALLBACK DATA (mostrado si Supabase vacío)
   ============================================ */
const BIKES_IMG = 'assets/bicicletas/';
const PARTS_IMG = 'assets/repuestos/';

const DEFAULT_BIKES = [
  { id: 'b1', name: 'Trail Rider Pro 29', tag: 'MTB', desc: 'Bicicleta de montaña con cuadro de aluminio 6061 y geometría agresiva para senderos técnicos.', price: 420000, image: BIKES_IMG + 'bici1.jpg', specs: { 'Cuadro': 'Aluminio 6061', 'Talla': '17" / 19"', 'Ruedas': '29"', 'Cambios': 'Shimano 21v', 'Frenos': 'Disco hidráulico', 'Peso': '13.8 kg' } },
  { id: 'b2', name: 'Enduro X Beast', tag: 'MTB', desc: 'Doble suspensión para los riders más exigentes. Domina cualquier descenso con control total.', price: 780000, image: BIKES_IMG + 'bici2.jpg', specs: { 'Cuadro': 'Aluminio T6', 'Suspensión': 'Doble 150mm', 'Ruedas': '27.5"', 'Cambios': 'SRAM 12v', 'Frenos': 'Disco 4 pistones', 'Peso': '15.2 kg' } },
  { id: 'b3', name: 'Veloz Carbon Road', tag: 'Ruta', desc: 'Cuadro de fibra de carbono ultraligero para conquistar los kilómetros de asfalto.', price: 950000, image: BIKES_IMG + 'bici3.png', specs: { 'Cuadro': 'Carbono T700', 'Talla': '54 / 56 / 58', 'Ruedas': '700c', 'Grupo': 'Shimano 105 11v', 'Frenos': 'Rim brake', 'Peso': '8.4 kg' } },
  { id: 'b4', name: 'Urban Commuter 7', tag: 'Urbana', desc: 'La compañera perfecta para la ciudad. Robusta, cómoda y con todo lo necesario.', price: 210000, image: BIKES_IMG + 'bici4.jpg', specs: { 'Cuadro': 'Acero hi-ten', 'Talla': 'M / L', 'Ruedas': '28"', 'Cambios': 'Shimano 7v', 'Frenos': 'V-brake', 'Peso': '14.5 kg' } },
  { id: 'b5', name: 'E-Power Urban 500', tag: 'E-Bike', desc: 'Bicicleta eléctrica con motor central de 500W y 80 km de autonomía.', price: 1350000, image: BIKES_IMG + 'bici5.png', specs: { 'Motor': 'Central 500W', 'Batería': '48V 13Ah', 'Autonomía': '80 km', 'Carga': '4-5 hs', 'Frenos': 'Disco hidráulico', 'Peso': '22 kg' } },
  { id: 'b6', name: 'Cross Gravel 700', tag: 'Gravel', desc: 'Versátil y aventurera. Igual de cómoda en asfalto que en ripio.', price: 560000, image: BIKES_IMG + 'bici6.webp', specs: { 'Cuadro': 'Aluminio 6061', 'Ruedas': '700c', 'Neumáticos': '700x38c', 'Grupo': 'Shimano GRX 10v', 'Frenos': 'Disco mecánico', 'Peso': '10.8 kg' } }
];

const DEFAULT_PARTS = [
  { id: 'p1', name: 'Juego de frenos Shimano BR-MT200', tag: 'Frenos', desc: 'Frenos de disco hidráulico, par delantero + trasero.', price: 42000, image: PARTS_IMG + 'repuestos1.webp', specs: { 'Tipo': 'Hidráulico', 'Pistones': '2', 'Rotores': '160mm', 'Compatibilidad': 'MTB / Urbana' } },
  { id: 'p2', name: 'Cubierta Maxxis Ardent 29x2.25', tag: 'Neumáticos', desc: 'Cubierta XC/Trail con taco intermedio y compound dual.', price: 18500, image: PARTS_IMG + 'repuestos2.webp', specs: { 'Medida': '29 x 2.25"', 'Compound': 'Dual 60/70a', 'TPI': '60', 'Montaje': 'Tubeless Ready' } },
  { id: 'p3', name: 'Cassette Shimano HG400 9v 11-36', tag: 'Transmisión', desc: 'Cassette de 9 velocidades con rango amplio.', price: 12800, image: PARTS_IMG + 'repuestos3.jpg', specs: { 'Velocidades': '9', 'Rango': '11-36T', 'Cuerpo': 'Shimano HG', 'Material': 'Acero' } },
  { id: 'p4', name: 'Manubrio Ritchey WCS Carbon 740mm', tag: 'Cockpit', desc: 'Manubrio de fibra de carbono ultraligero.', price: 32000, image: PARTS_IMG + 'repuestos4.jpg', specs: { 'Material': 'Carbono UD', 'Ancho': '740mm', 'Rise': '20mm', 'Clamp': '31.8mm' } },
  { id: 'p5', name: 'Sillín Selle Italia X-Cross Boost', tag: 'Sillín', desc: 'Sillín de gravel con canal central abierto.', price: 24000, image: PARTS_IMG + 'repuestos5.jpg', specs: { 'Largo': '257mm', 'Ancho': '148mm', 'Riel': 'Carbono', 'Peso': '215g' } },
  { id: 'p6', name: 'Horquilla Rockshox Recon RL 29"', tag: 'Suspensión', desc: 'Horquilla de suspensión air con recorrido de 120mm.', price: 98000, image: PARTS_IMG + 'repuestos6.webp', specs: { 'Recorrido': '120mm', 'Rueda': '29"', 'Eje': '15x110mm Boost', 'Peso': '1920g' } }
];

const SERVICES = [
  { id: 's1', name: 'Afinación completa', desc: 'Ajuste de frenos, cambios, cables y lubricación general.', price: 8500 },
  { id: 's2', name: 'Cambio de cables', desc: 'Cables y fundas de freno y cambio, todos los ejes.', price: 4200 },
  { id: 's3', name: 'Centrado de rueda', desc: 'Centrado y tensado de radios de una rueda.', price: 3500 },
  { id: 's4', name: 'Armado de rueda', desc: 'Armado completo de una rueda nueva desde cero.', price: 9000 },
  { id: 's5', name: 'Cambio de cadena', desc: 'Retiro de cadena usada y colocación de cadena nueva.', price: 2800 },
  { id: 's6', name: 'Purgado de frenos hidráulicos', desc: 'Purga y relleno de aceite de un circuito hidráulico.', price: 5500 },
  { id: 's7', name: 'Mantenimiento de horquilla', desc: 'Cambio de aceite y retenes de horquilla telescópica.', price: 12000 },
  { id: 's8', name: 'Desmontaje y armado', desc: 'Desarmado completo, limpieza y reensamblado.', price: 18000 }
];

const SUCURSALES = [
  { name: 'Palermo', addr: 'Av. Santa Fe 3421, CABA', hours: 'Lun–Sáb 9–20 hs', lat: -34.5938, lng: -58.4117 },
  { name: 'Caballito', addr: 'Av. Rivadavia 5782, CABA', hours: 'Lun–Sáb 9–20 hs', lat: -34.6192, lng: -58.4518 },
  { name: 'Belgrano', addr: 'Av. Cabildo 2010, CABA', hours: 'Lun–Sáb 10–19 hs', lat: -34.5628, lng: -58.4590 },
  { name: 'San Isidro', addr: 'Av. del Libertador 16500, GBA', hours: 'Mar–Dom 10–18 hs', lat: -34.4731, lng: -58.5120 },
  { name: 'La Plata', addr: 'Calle 13 N°875, La Plata', hours: 'Lun–Vie 9–18 hs', lat: -34.9205, lng: -57.9536 }
];

const WA_NUMBER = '5491100000000';

/* ============================================
   STATE
   ============================================ */
let bikes = [];
let parts = [];
let bikeFilter = 'Todos';
let partFilter = 'Todos';
let selectedServices = new Set();
let carouselIndex = 0;
let carouselTotal = 0;
let carouselInterval = null;

/* ============================================
   SUPABASE — mapeo de filas a objetos de app
   ============================================ */
function fromDB(row) {
  return {
    id: row.id,
    name: row.name,
    tag: row.tag,
    desc: row.description,
    price: Number(row.price),
    image: row.image_url,
    specs: row.specs || {}
  };
}

/* ============================================
   CARGA DE DATOS
   ============================================ */
async function loadData() {
  try {
    const [bikesRes, partsRes] = await Promise.all([
      supabase.from('bikes').select('*').order('created_at'),
      supabase.from('parts').select('*').order('created_at')
    ]);

    bikes = (!bikesRes.error && bikesRes.data && bikesRes.data.length)
      ? bikesRes.data.map(fromDB)
      : DEFAULT_BIKES;

    parts = (!partsRes.error && partsRes.data && partsRes.data.length)
      ? partsRes.data.map(fromDB)
      : DEFAULT_PARTS;
  } catch {
    bikes = DEFAULT_BIKES;
    parts = DEFAULT_PARTS;
  }
}

/* ============================================
   CAROUSEL
   ============================================ */
function buildCarousel() {
  const track = document.getElementById('carouselTrack');
  const dotsWrap = document.getElementById('carouselDots');
  if (!track || !dotsWrap) return;

  const slides = bikes.length ? bikes : DEFAULT_BIKES;
  carouselTotal = slides.length;

  track.innerHTML = slides.map(b => `
    <div class="carousel__slide">
      <img src="${b.image}" alt="${b.name}" loading="eager" />
      <div class="carousel__caption">
        <span class="carousel__caption-tag">${b.tag}</span>
        <p class="carousel__caption-name">${b.name}</p>
        <p class="carousel__caption-price">$${b.price.toLocaleString('es-AR')}</p>
      </div>
    </div>
  `).join('');

  dotsWrap.innerHTML = slides.map((_, i) => `
    <button class="carousel__dot${i === 0 ? ' active' : ''}" role="tab" aria-selected="${i === 0}" aria-label="Slide ${i + 1}" data-idx="${i}"></button>
  `).join('');

  dotsWrap.querySelectorAll('.carousel__dot').forEach(dot => {
    dot.addEventListener('click', () => goToSlide(+dot.dataset.idx));
  });

  goToSlide(0);
  startCarouselAuto();
}

function goToSlide(idx) {
  carouselIndex = (idx + carouselTotal) % carouselTotal;
  document.getElementById('carouselTrack').style.transform = `translateX(-${carouselIndex * 100}%)`;
  document.querySelectorAll('.carousel__dot').forEach((d, i) => {
    d.classList.toggle('active', i === carouselIndex);
    d.setAttribute('aria-selected', i === carouselIndex);
  });
}

function startCarouselAuto() {
  clearInterval(carouselInterval);
  carouselInterval = setInterval(() => goToSlide(carouselIndex + 1), 5000);
}

function resetCarouselTimer() {
  clearInterval(carouselInterval);
  startCarouselAuto();
}

/* ============================================
   PRODUCT CARDS
   ============================================ */
function formatPrice(n) {
  return '$' + Number(n).toLocaleString('es-AR');
}

function buildCard(item) {
  const div = document.createElement('div');
  div.className = 'product-card';
  div.setAttribute('tabindex', '0');
  div.setAttribute('role', 'button');
  div.setAttribute('aria-label', `Ver ${item.name}`);
  div.innerHTML = `
    <div class="product-card__img-wrap">
      <img src="${item.image}" alt="${item.name}" loading="lazy" />
    </div>
    <div class="product-card__body">
      <span class="product-card__tag">${item.tag}</span>
      <p class="product-card__name">${item.name}</p>
      <p class="product-card__desc">${item.desc}</p>
      <div class="product-card__footer">
        <span class="product-card__price">${formatPrice(item.price)}</span>
        <button class="product-card__btn">Ver más</button>
      </div>
    </div>
  `;
  div.addEventListener('click', () => openModal(item));
  div.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openModal(item); });
  return div;
}

/* ============================================
   BIKES SECTION
   ============================================ */
function renderBikes() {
  const grid = document.getElementById('bikesGrid');
  const empty = document.getElementById('bikesEmpty');
  const filterBar = document.getElementById('bikeFilters');
  if (!grid) return;

  const tags = ['Todos', ...new Set(bikes.map(b => b.tag))];
  filterBar.innerHTML = tags.map(t =>
    `<button class="filter-btn${t === bikeFilter ? ' active' : ''}" data-tag="${t}">${t}</button>`
  ).join('');
  filterBar.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => { bikeFilter = btn.dataset.tag; renderBikes(); });
  });

  const filtered = bikeFilter === 'Todos' ? bikes : bikes.filter(b => b.tag === bikeFilter);
  grid.innerHTML = '';
  empty.hidden = !!filtered.length;
  filtered.forEach(b => grid.appendChild(buildCard(b)));
}

/* ============================================
   PARTS SECTION
   ============================================ */
function renderParts() {
  const grid = document.getElementById('partsGrid');
  const empty = document.getElementById('partsEmpty');
  const filterBar = document.getElementById('partsFilters');
  if (!grid) return;

  const tags = ['Todos', ...new Set(parts.map(p => p.tag))];
  filterBar.innerHTML = tags.map(t =>
    `<button class="filter-btn${t === partFilter ? ' active' : ''}" data-tag="${t}">${t}</button>`
  ).join('');
  filterBar.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => { partFilter = btn.dataset.tag; renderParts(); });
  });

  const filtered = partFilter === 'Todos' ? parts : parts.filter(p => p.tag === partFilter);
  grid.innerHTML = '';
  empty.hidden = !!filtered.length;
  filtered.forEach(p => grid.appendChild(buildCard(p)));
}

/* ============================================
   MODAL
   ============================================ */
function openModal(item) {
  const overlay = document.getElementById('modalOverlay');
  document.getElementById('modalImg').src = item.image;
  document.getElementById('modalImg').alt = item.name;
  document.getElementById('modalTag').textContent = item.tag;
  document.getElementById('modalName').textContent = item.name;
  document.getElementById('modalDesc').textContent = item.desc;
  document.getElementById('modalPrice').textContent = formatPrice(item.price);

  const specsEl = document.getElementById('modalSpecs');
  specsEl.innerHTML = '';
  Object.entries(item.specs || {}).forEach(([k, v]) => {
    const div = document.createElement('div');
    div.className = 'modal__spec-item';
    div.innerHTML = `<span class="modal__spec-key">${k}</span><span class="modal__spec-val">${v}</span>`;
    specsEl.appendChild(div);
  });

  const waMsg = encodeURIComponent(`Hola! Me interesa ${item.name} (${formatPrice(item.price)}). ¿Tienen stock?`);
  document.getElementById('modalWa').href = `https://wa.me/${WA_NUMBER}?text=${waMsg}`;

  overlay.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('modalClose').focus();
}

function closeModal() {
  document.getElementById('modalOverlay').hidden = true;
  document.body.style.overflow = '';
}

/* ============================================
   SERVICIOS
   ============================================ */
function renderServices() {
  const grid = document.getElementById('serviciosGrid');
  if (!grid) return;

  grid.innerHTML = SERVICES.map(s => `
    <div class="service-card" role="checkbox" aria-checked="false" tabindex="0" data-id="${s.id}">
      <div class="service-card__check" aria-hidden="true"></div>
      <div class="service-card__info">
        <p class="service-card__name">${s.name}</p>
        <p class="service-card__desc">${s.desc}</p>
        <p class="service-card__price">${formatPrice(s.price)}</p>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', () => toggleService(card));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') toggleService(card); });
  });
}

function toggleService(card) {
  const id = card.dataset.id;
  if (selectedServices.has(id)) {
    selectedServices.delete(id);
    card.classList.remove('selected');
    card.setAttribute('aria-checked', 'false');
  } else {
    selectedServices.add(id);
    card.classList.add('selected');
    card.setAttribute('aria-checked', 'true');
  }
  updateSummary();
}

function updateSummary() {
  const list = document.getElementById('summaryList');
  const divider = document.getElementById('summaryDivider');
  const totalEl = document.getElementById('summaryTotal');
  const amountEl = document.getElementById('totalAmount');
  const waBtn = document.getElementById('summaryWhatsapp');

  const selected = SERVICES.filter(s => selectedServices.has(s.id));
  const total = selected.reduce((acc, s) => acc + s.price, 0);

  if (!selected.length) {
    list.innerHTML = '<li class="summary__empty">Seleccioná servicios para ver el total</li>';
    divider.hidden = true;
    totalEl.hidden = true;
    waBtn.hidden = true;
  } else {
    list.innerHTML = selected.map(s => `
      <li class="summary__item">
        <span class="summary__item-name">${s.name}</span>
        <span class="summary__item-price">${formatPrice(s.price)}</span>
      </li>
    `).join('');
    divider.hidden = false;
    totalEl.hidden = false;
    waBtn.hidden = false;
    amountEl.textContent = formatPrice(total);
    const names = selected.map(s => s.name).join(', ');
    const waMsg = encodeURIComponent(`Hola! Quiero pedir turno para: ${names}. Total estimado: ${formatPrice(total)}`);
    waBtn.href = `https://wa.me/${WA_NUMBER}?text=${waMsg}`;
  }
}

/* ============================================
   MAPA
   ============================================ */
function initMap() {
  const mapEl = document.getElementById('map');
  if (!mapEl || !window.L) return;

  const map = L.map('map').setView([-34.62, -58.44], 11);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 18
  }).addTo(map);

  const icon = L.divIcon({
    className: '',
    html: `<div style="width:32px;height:32px;background:#F97316;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.3)"></div>`,
    iconSize: [32, 32], iconAnchor: [16, 32], popupAnchor: [0, -32]
  });

  const listEl = document.getElementById('sucursalesList');
  listEl.innerHTML = '';

  SUCURSALES.forEach((s, i) => {
    const marker = L.marker([s.lat, s.lng], { icon })
      .addTo(map)
      .bindPopup(`<strong>${s.name}</strong><br>${s.addr}<br><em>${s.hours}</em>`);

    marker.on('click', () => highlightSucursal(i));

    const item = document.createElement('div');
    item.className = 'sucursal-item';
    item.innerHTML = `
      <p class="sucursal-item__name">${s.name}</p>
      <p class="sucursal-item__addr">${s.addr}</p>
      <p class="sucursal-item__hours">${s.hours}</p>
    `;
    item.addEventListener('click', () => {
      map.setView([s.lat, s.lng], 15);
      marker.openPopup();
      highlightSucursal(i);
    });
    listEl.appendChild(item);
  });
}

function highlightSucursal(idx) {
  document.querySelectorAll('.sucursal-item').forEach((el, i) => el.classList.toggle('active', i === idx));
}

/* ============================================
   NAVBAR
   ============================================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');

  window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 10), { passive: true });

  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });

  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ============================================
   REVEAL
   ============================================ */
function initReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ============================================
   INIT
   ============================================ */
document.addEventListener('DOMContentLoaded', async () => {
  await loadData();

  initNavbar();
  buildCarousel();
  renderBikes();
  renderParts();
  renderServices();
  initMap();
  initReveal();

  document.getElementById('carouselPrev').addEventListener('click', () => { goToSlide(carouselIndex - 1); resetCarouselTimer(); });
  document.getElementById('carouselNext').addEventListener('click', () => { goToSlide(carouselIndex + 1); resetCarouselTimer(); });

  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalOverlay').addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  const hero = document.querySelector('.hero');
  hero.addEventListener('mouseenter', () => clearInterval(carouselInterval));
  hero.addEventListener('mouseleave', startCarouselAuto);
});
