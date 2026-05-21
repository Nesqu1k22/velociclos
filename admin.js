'use strict';

/* ============================================
   CONFIG
   ============================================ */
const ADMIN_PASSWORD = 'velociclos2025';
const STORAGE_BUCKET = 'products';

/* ============================================
   STATE
   ============================================ */
let currentTab = 'bikes';
let currentItems = [];
let editingId = null;
let deletingId = null;
let toastTimer = null;

/* ============================================
   AUTH
   ============================================ */
document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  const pass = document.getElementById('loginPass').value;
  const err = document.getElementById('loginError');
  if (pass === ADMIN_PASSWORD) {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminApp').classList.add('visible');
    renderList();
  } else {
    err.classList.add('show');
    setTimeout(() => err.classList.remove('show'), 3000);
  }
});

/* ============================================
   DB HELPERS
   ============================================ */
function tableName() {
  return currentTab === 'bikes' ? 'bikes' : 'parts';
}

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

async function fetchItems() {
  const { data, error } = await supabase
    .from(tableName())
    .select('*')
    .order('created_at');
  if (error) { showToast('Error al cargar datos', 'error'); return []; }
  return data.map(fromDB);
}

/* ============================================
   TABS
   ============================================ */
function switchTab(tab) {
  currentTab = tab;
  document.getElementById('tabBikesLink').classList.toggle('active', tab === 'bikes');
  document.getElementById('tabPartsLink').classList.toggle('active', tab === 'parts');
  document.getElementById('panelBikes').classList.toggle('active', tab === 'bikes');
  document.getElementById('panelParts').classList.toggle('active', tab === 'parts');
  document.getElementById('adminTitle').textContent = tab === 'bikes' ? 'Bicicletas' : 'Repuestos';
  renderList();
}

/* ============================================
   RENDER LIST
   ============================================ */
async function renderList() {
  const listId = currentTab === 'bikes' ? 'bikesList' : 'partsList';
  const el = document.getElementById(listId);
  el.innerHTML = '<div class="empty-state"><p>Cargando…</p></div>';

  currentItems = await fetchItems();

  if (!currentItems.length) {
    el.innerHTML = `
      <div class="empty-state">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>
        <p>No hay productos. Agregá uno.</p>
      </div>`;
    return;
  }

  el.innerHTML = currentItems.map(item => `
    <div class="item-row">
      <img class="item-row__img" src="${item.image}" alt="${item.name}"
        onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'64\' height=\'64\'%3E%3Crect fill=\'%23f3f4f6\' width=\'64\' height=\'64\'/%3E%3C/svg%3E'" />
      <div class="item-row__info">
        <p class="item-row__name">${item.name}</p>
        <p class="item-row__meta"><span class="item-row__tag">${item.tag}</span></p>
      </div>
      <span class="item-row__price">$${Number(item.price).toLocaleString('es-AR')}</span>
      <div class="item-row__actions">
        <button class="btn-icon" onclick="openForm('${item.id}')" title="Editar">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
        </button>
        <button class="btn-icon btn-icon--danger" onclick="openConfirm('${item.id}')" title="Eliminar">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>
        </button>
      </div>
    </div>
  `).join('');
}

/* ============================================
   FORM
   ============================================ */
function openForm(id) {
  editingId = id || null;
  clearForm();

  const label = currentTab === 'bikes' ? 'bicicleta' : 'repuesto';
  document.getElementById('formTitle').textContent = id ? `Editar ${label}` : `Agregar ${label}`;

  if (id) {
    const item = currentItems.find(x => x.id === id);
    if (!item) return;
    document.getElementById('fieldId').value = item.id;
    document.getElementById('fieldName').value = item.name;
    document.getElementById('fieldTag').value = item.tag;
    document.getElementById('fieldPrice').value = item.price;
    document.getElementById('fieldDesc').value = item.desc;
    document.getElementById('fieldImage').value = item.image;
    showPreview(item.image);
    Object.entries(item.specs || {}).forEach(([k, v]) => addSpec(k, v));
  } else {
    addSpec();
  }

  document.getElementById('formOverlay').hidden = false;
  document.getElementById('fieldName').focus();
}

function closeForm() {
  document.getElementById('formOverlay').hidden = true;
  editingId = null;
}

function clearForm() {
  document.getElementById('itemForm').reset();
  document.getElementById('fieldId').value = '';
  document.getElementById('fieldImage').value = '';
  document.getElementById('specsList').innerHTML = '';
  const preview = document.getElementById('imgPreview');
  preview.src = '';
  preview.classList.remove('show');
  document.getElementById('uploadText').style.display = '';
}

/* ============================================
   IMAGE UPLOAD — SUPABASE STORAGE
   ============================================ */
async function handleImageUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) { showToast('Imagen muy grande (máx. 5 MB)', 'error'); return; }

  const btn = document.querySelector('.btn-save');
  btn.disabled = true;
  showToast('Subiendo imagen…', '');

  const ext = file.name.split('.').pop().toLowerCase();
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(filename, file, { cacheControl: '3600', upsert: false });

  btn.disabled = false;

  if (error) {
    showToast('Error al subir imagen', 'error');
    return;
  }

  const { data: { publicUrl } } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(filename);
  document.getElementById('fieldImage').value = publicUrl;
  showPreview(publicUrl);
  showToast('Imagen subida', 'success');
}

function showPreview(src) {
  const preview = document.getElementById('imgPreview');
  const text = document.getElementById('uploadText');
  preview.src = src;
  preview.classList.add('show');
  text.style.display = 'none';
}

/* ============================================
   SPECS
   ============================================ */
function addSpec(key, val) {
  const list = document.getElementById('specsList');
  const row = document.createElement('div');
  row.className = 'spec-row';
  row.innerHTML = `
    <input type="text" class="spec-key" placeholder="Clave (ej: Cuadro)" value="${key || ''}" />
    <input type="text" class="spec-val" placeholder="Valor (ej: Aluminio)" value="${val || ''}" />
    <button type="button" class="btn-remove-spec" onclick="this.parentElement.remove()" aria-label="Eliminar">✕</button>
  `;
  list.appendChild(row);
  if (!key) row.querySelector('.spec-key').focus();
}

function collectSpecs() {
  const specs = {};
  document.querySelectorAll('#specsList .spec-row').forEach(row => {
    const k = row.querySelector('.spec-key').value.trim();
    const v = row.querySelector('.spec-val').value.trim();
    if (k && v) specs[k] = v;
  });
  return specs;
}

/* ============================================
   SAVE (INSERT / UPDATE)
   ============================================ */
async function saveItem() {
  const name = document.getElementById('fieldName').value.trim();
  const tag = document.getElementById('fieldTag').value.trim();
  const price = parseFloat(document.getElementById('fieldPrice').value);
  const desc = document.getElementById('fieldDesc').value.trim();
  const image_url = document.getElementById('fieldImage').value.trim();

  if (!name || !tag || !desc || isNaN(price)) { showToast('Completá todos los campos requeridos', 'error'); return; }
  if (!image_url) { showToast('Seleccioná una imagen', 'error'); return; }

  const record = { name, tag, description: desc, price, image_url, specs: collectSpecs() };

  const btn = document.querySelector('.btn-save');
  btn.disabled = true;
  btn.textContent = 'Guardando…';

  let error;
  if (editingId) {
    ({ error } = await supabase.from(tableName()).update(record).eq('id', editingId));
  } else {
    ({ error } = await supabase.from(tableName()).insert(record));
  }

  btn.disabled = false;
  btn.textContent = 'Guardar';

  if (error) { showToast('Error al guardar', 'error'); return; }

  closeForm();
  await renderList();
  showToast(editingId ? 'Producto actualizado' : 'Producto agregado', 'success');
}

/* ============================================
   DELETE
   ============================================ */
function openConfirm(id) {
  deletingId = id;
  document.getElementById('confirmOverlay').hidden = false;
}

function closeConfirm() {
  deletingId = null;
  document.getElementById('confirmOverlay').hidden = true;
}

async function confirmDelete() {
  if (!deletingId) return;
  const { error } = await supabase.from(tableName()).delete().eq('id', deletingId);
  if (error) { showToast('Error al eliminar', 'error'); return; }
  closeConfirm();
  await renderList();
  showToast('Producto eliminado', 'success');
}

/* ============================================
   TOAST
   ============================================ */
function showToast(msg, type) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast ${type || ''} show`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

/* ============================================
   EVENTOS GLOBALES
   ============================================ */
document.getElementById('formOverlay').addEventListener('click', e => { if (e.target === e.currentTarget) closeForm(); });
document.getElementById('confirmOverlay').addEventListener('click', e => { if (e.target === e.currentTarget) closeConfirm(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeForm(); closeConfirm(); } });
