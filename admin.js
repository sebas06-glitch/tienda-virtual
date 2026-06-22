// ── Protección: solo admin logueado ────────────────────────────────────
if (sessionStorage.getItem('ns_admin') !== 'true') {
    window.location.href = 'login.html';
}

// ── Datos de productos (sincronizados con tienda.js) ──────────────────
let inventory = [
    { id:1,  name:'Edición Especial Selección Colombia',              category:'Selecciones y Clubes', price:85000,  oldPrice:null,   stock:10, badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780446982/c3d13cf7-1bc7-4b1b-bdef-16d85c9a61f4_gydhsu.png' },
    { id:2,  name:'Club Atlético de Madrid TEP 25/26',                category:'Selecciones y Clubes', price:85000,  oldPrice:null,   stock:8,  badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780448819/622e58f3-1c3d-468c-8c6e-9d9b3cf3a389_k2ihdp.png' },
    { id:3,  name:'Selección Portugal Local 2026',                    category:'Selecciones y Clubes', price:140000, oldPrice:null,   stock:6,  badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780449444/97925b5d-6bc3-4f92-8322-80f5287645ea_ommihu.png' },
    { id:4,  name:'Manchester City TEP 25/26',                        category:'Selecciones y Clubes', price:85000,  oldPrice:null,   stock:12, badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780451242/bf13b7f0-c8b5-46d6-b64c-39dbbd2fb56e.png' },
    { id:5,  name:'Liverpool TEP 25/26',                              category:'Selecciones y Clubes', price:85000,  oldPrice:null,   stock:9,  badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780450737/9628ba51-a19f-41e4-a3dd-0b46187c9094_wafuh5.png' },
    { id:6,  name:'FC Barcelona Visitante TEP 25/26',                 category:'Selecciones y Clubes', price:85000,  oldPrice:null,   stock:7,  badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780451267/d55040d4-3c4f-42c6-ab1a-08cb96d0ab04.png' },
    { id:7,  name:'River Plate Local TEP 25/26',                      category:'Selecciones y Clubes', price:85000,  oldPrice:null,   stock:5,  badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780451528/badf55c0-60a8-4189-a005-19cf981e58f5.png' },
    { id:8,  name:'PSG Local TEP 25/26',                              category:'Selecciones y Clubes', price:85000,  oldPrice:null,   stock:11, badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780495148/7b4a66d4-1ec8-49e5-86e7-3893515beb20.png' },
    { id:9,  name:'Selección Inglaterra Local 2026',                  category:'Selecciones y Clubes', price:140000, oldPrice:null,   stock:4,  badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780495500/65e0e6fc-e464-402c-8a33-8f4f1fc5887f.png' },
    { id:10, name:'Selección Argentina Parche Campeón Mundial 2026',  category:'Selecciones y Clubes', price:160000, oldPrice:null,   stock:3,  badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780495627/a9efc241-05af-4f52-8275-fa1783b3a782.png' },
    { id:11, name:'Selección Portugal Visitante 2026',                category:'Selecciones y Clubes', price:140000, oldPrice:null,   stock:6,  badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780496310/7cd4bfda-1b00-4a19-a01a-c4c4ffed2755.png' },
    { id:12, name:'Selección Colombia Local 2026',                    category:'Selecciones y Clubes', price:140000, oldPrice:null,   stock:15, badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780496328/a038e99d-2d64-427a-be53-055a8a08c813.png' },
    { id:13, name:'París Saint-Germain',                              category:'Selecciones y Clubes', price:85000,  oldPrice:null,   stock:0,  badge:'new', img:'' },

    { id:19, name:'Nike Air Max Plus 3',                              category:'Calzado', price:60000,  oldPrice:80000,  stock:7,  badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780433763/4be9a226-3298-41d1-a077-13ff73cfbdf2_x2m9tr.png' },
    { id:20, name:'Nike Air Flex Runner Black Purple',                 category:'Calzado', price:0,      oldPrice:null,   stock:0,  badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780409750/d96d4c91-2371-4afb-8b59-a98e85aebc5b_tkmoz3.png' },
    { id:21, name:'Street Wave Black Red',                            category:'Calzado', price:50000,  oldPrice:null,   stock:8,  badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780409942/860c4985-261e-40fd-8814-c591be648a6c_kijcux.png' },
    { id:22, name:'Gato Fusion Pro IC',                               category:'Calzado', price:58000,  oldPrice:88000,  stock:5,  badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780410370/d4db219f-ac4e-4721-8c8a-4a8cab85b46b_kmiqpk.png' },
    { id:23, name:'Gato Vortex Pro IC',                               category:'Calzado', price:58000,  oldPrice:88000,  stock:3,  badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780411348/82bd22cf-1749-4182-8b12-d9b2bfcddb57.png' },
    { id:24, name:'Gato Aqualux Pro IC',                              category:'Calzado', price:58000,  oldPrice:88000,  stock:4,  badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780411708/Captura_de_pantalla_2026-06-02_094716_l1qppu.png' },
    { id:25, name:'Vans Knu Skool',                                   category:'Calzado', price:50000,  oldPrice:null,   stock:6,  badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780433696/dcf122ef-5e00-4ce0-bb3b-dd964045cbc9.png' },
    { id:26, name:'Bota Caterpillar Café',                            category:'Calzado', price:80000,  oldPrice:160000, stock:2,  badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780442432/decb22c6-6cb1-4db6-86d3-0c6ed9844501.png' },
    { id:27, name:'Bota Caterpillar Negra',                           category:'Calzado', price:80000,  oldPrice:160000, stock:2,  badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780442965/f7f93e92-7ed3-4a25-b258-6fc540e468a1.png' },
    { id:28, name:'Bota Caterpillar Miel',                            category:'Calzado', price:80000,  oldPrice:160000, stock:1,  badge:'new', img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780443940/77aee274-d736-45fa-aa05-cf9bd30f76f5.png' },
];

let nextId = 100;
let editingId = null;

const fmt = n => '$' + n.toLocaleString('es-CO');

// ── Helpers ──────────────────────────────────────────────────────────
function stockStatus(s) {
    if (s === 0)  return { cls: 'status-out',  label: 'Sin stock' };
    if (s <= 5)   return { cls: 'status-low',  label: 'Stock bajo' };
    return            { cls: 'status-ok',   label: 'Disponible' };
}

function stockByFilter(item, filter) {
    if (filter === 'all') return true;
    if (filter === 'out') return item.stock === 0;
    if (filter === 'low') return item.stock > 0 && item.stock <= 5;
    if (filter === 'ok')  return item.stock > 5;
    return true;
}

// ── Navigation ────────────────────────────────────────────────────────
function showSection(id) {
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    document.getElementById('section-' + id).classList.remove('hidden');
    document.querySelectorAll('.nav-item').forEach(b => {
        if (b.textContent.toLowerCase().includes(id === 'agregar' ? 'agregar' : id === 'estadisticas' ? 'estad' : 'inven'))
            b.classList.add('active');
    });

    const titles = {
        inventario:   ['Inventario',    'Gestiona todos tus productos'],
        agregar:      ['Agregar Producto', 'Añade nuevos artículos al catálogo'],
        estadisticas: ['Estadísticas',  'Resumen del inventario'],
    };
    document.getElementById('pageTitle').textContent = titles[id][0];
    document.getElementById('pageSub').textContent   = titles[id][1];

    if (id === 'estadisticas') renderStats();
}

// ── Render Table ──────────────────────────────────────────────────────
function renderTable() {
    const search    = document.getElementById('searchInput').value.toLowerCase();
    const catF      = document.getElementById('catFilter').value;
    const stockF    = document.getElementById('stockFilter').value;

    const filtered = inventory.filter(p => {
        const matchName = p.name.toLowerCase().includes(search);
        const matchCat  = catF === 'all' || p.category === catF;
        const matchStk  = stockByFilter(p, stockF);
        return matchName && matchCat && matchStk && p.name;
    });

    // Update chips
    const all     = inventory.filter(p => p.name);
    const lowCnt  = all.filter(p => p.stock > 0 && p.stock <= 5).length;
    const outCnt  = all.filter(p => p.stock === 0).length;
    const val     = all.reduce((s, p) => s + (p.price * p.stock), 0);
    document.getElementById('statTotal').textContent = all.length;
    document.getElementById('statLow').textContent   = lowCnt;
    document.getElementById('statOut').textContent   = outCnt;
    document.getElementById('statValue').textContent = fmt(val);

    const body = document.getElementById('tableBody');
    body.innerHTML = '';

    if (filtered.length === 0) {
        body.innerHTML = `<tr><td colspan="8" style="text-align:center; padding:2.5rem; color:var(--muted); font-size:0.82rem;">Sin resultados</td></tr>`;
        return;
    }

    filtered.forEach(p => {
        const st = stockStatus(p.stock);
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                ${p.img
                    ? `<img class="prod-thumb" src="${p.img}" alt="${p.name}" />`
                    : `<div class="prod-thumb-placeholder">👕</div>`}
            </td>
            <td>
                <div class="prod-name">${p.name || '—'}</div>
                <div class="prod-id">#${p.id}</div>
            </td>
            <td><span class="cat-tag">${p.category}</span></td>
            <td>
                <div class="price-cell">${p.price ? fmt(p.price) : '—'}</div>
                ${p.oldPrice ? `<div class="old-price-cell">${fmt(p.oldPrice)}</div>` : ''}
            </td>
            <td>${p.oldPrice ? `<span style="color:var(--muted);font-size:0.8rem;">${fmt(p.oldPrice)}</span>` : '<span style="color:var(--muted);font-size:0.75rem;">—</span>'}</td>
            <td>
                <div class="stock-cell">
                    <button class="stock-btn" onclick="changeStock(${p.id}, -1)">−</button>
                    <span class="stock-val">${p.stock}</span>
                    <button class="stock-btn" onclick="changeStock(${p.id}, +1)">+</button>
                </div>
            </td>
            <td><span class="status-badge ${st.cls}">${st.label}</span></td>
            <td>
                <div class="action-btns">
                    <button class="btn-edit" onclick="openEdit(${p.id})" title="Editar"><i class="fas fa-pen"></i></button>
                    <button class="btn-del"  onclick="deleteProduct(${p.id})" title="Eliminar"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        `;
        body.appendChild(tr);
    });
}

// ── Stock inline ──────────────────────────────────────────────────────
function changeStock(id, delta) {
    const item = inventory.find(p => p.id === id);
    if (!item) return;
    item.stock = Math.max(0, item.stock + delta);
    renderTable();
    showToast(`Stock de "${item.name}" → ${item.stock}`);
}

// ── Delete ────────────────────────────────────────────────────────────
function deleteProduct(id) {
    const item = inventory.find(p => p.id === id);
    if (!item) return;
    if (!confirm(`¿Eliminar "${item.name}"?`)) return;
    inventory = inventory.filter(p => p.id !== id);
    renderTable();
    showToast('Producto eliminado');
}

// ── Edit modal ────────────────────────────────────────────────────────
function openEdit(id) {
    const p = inventory.find(x => x.id === id);
    if (!p) return;
    editingId = id;
    document.getElementById('m-name').value    = p.name;
    document.getElementById('m-cat').value     = p.category;
    document.getElementById('m-price').value   = p.price;
    document.getElementById('m-oldprice').value= p.oldPrice || '';
    document.getElementById('m-stock').value   = p.stock;
    document.getElementById('m-img').value     = p.img || '';
    document.getElementById('modalBg').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('modalBg').classList.add('hidden');
    editingId = null;
}

function saveEdit() {
    if (!editingId) return;
    const p = inventory.find(x => x.id === editingId);
    if (!p) return;
    p.name     = document.getElementById('m-name').value.trim();
    p.category = document.getElementById('m-cat').value;
    p.price    = parseInt(document.getElementById('m-price').value) || 0;
    p.oldPrice = parseInt(document.getElementById('m-oldprice').value) || null;
    p.stock    = parseInt(document.getElementById('m-stock').value) || 0;
    p.img      = document.getElementById('m-img').value.trim();
    closeModal();
    renderTable();
    showToast('Producto actualizado ✓');
}

// ── Add product ───────────────────────────────────────────────────────
function addProduct() {
    const name     = document.getElementById('f-name').value.trim();
    const category = document.getElementById('f-cat').value;
    const price    = parseInt(document.getElementById('f-price').value) || 0;
    const oldPrice = parseInt(document.getElementById('f-oldprice').value) || null;
    const stock    = parseInt(document.getElementById('f-stock').value) || 0;
    const badge    = document.getElementById('f-badge').value;
    const img      = document.getElementById('f-img').value.trim();

    const msg = document.getElementById('formMsg');

    if (!name) {
        msg.textContent = 'El nombre del producto es obligatorio.';
        msg.className = 'form-msg error';
        return;
    }
    if (!price) {
        msg.textContent = 'Ingresa un precio válido.';
        msg.className = 'form-msg error';
        return;
    }

    inventory.push({ id: nextId++, name, category, price, oldPrice, stock, badge, img });
    clearForm();
    msg.textContent = `"${name}" agregado al inventario ✓`;
    msg.className = 'form-msg';
    showToast(`"${name}" agregado ✓`);
    setTimeout(() => msg.classList.add('hidden'), 3000);
}

function clearForm() {
    ['f-name','f-price','f-oldprice','f-img'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('f-stock').value = '10';
    document.getElementById('f-badge').value = 'new';
    document.getElementById('formMsg').classList.add('hidden');
}

// ── Stats ─────────────────────────────────────────────────────────────
function renderStats() {
    const all = inventory.filter(p => p.name);
    const cats = ['Selecciones y Clubes', 'Calzado', 'Ropa', 'Ofertas'];

    const totalVal    = all.reduce((s, p) => s + p.price * p.stock, 0);
    const totalItems  = all.reduce((s, p) => s + p.stock, 0);
    const avgPrice    = all.length ? Math.round(all.reduce((s, p) => s + p.price, 0) / all.length) : 0;
    const outOfStock  = all.filter(p => p.stock === 0).length;

    const grid = document.getElementById('statsGrid');

    const catRows = cats.map(cat => {
        const catProds = all.filter(p => p.category === cat);
        const maxStock = Math.max(...all.map(p => p.stock), 1);
        const catStock = catProds.reduce((s, p) => s + p.stock, 0);
        const pct = Math.round((catStock / Math.max(totalItems, 1)) * 100);
        return { cat, count: catProds.length, stock: catStock, pct };
    });

    grid.innerHTML = `
        <div class="stats-card">
            <h3>Valor total del inventario</h3>
            <div class="stats-big">${fmt(totalVal)}</div>
            <div class="stats-label">${all.length} productos · ${totalItems} unidades en total</div>
        </div>

        <div class="stats-card">
            <h3>Precio promedio</h3>
            <div class="stats-big">${fmt(avgPrice)}</div>
            <div class="stats-label">Promedio entre todos los productos activos</div>
        </div>

        <div class="stats-card">
            <h3>Alertas de stock</h3>
            <div class="stats-big" style="color:var(--danger)">${outOfStock}</div>
            <div class="stats-label">Productos sin stock · ${all.filter(p => p.stock > 0 && p.stock <= 5).length} con stock bajo</div>
        </div>

        <div class="stats-card" style="grid-column: 1 / -1">
            <h3>Distribución por categoría</h3>
            <div class="cat-breakdown">
                ${catRows.map(r => `
                    <div>
                        <div class="cat-row">
                            <span>${r.cat}</span>
                            <span style="color:var(--muted); font-size:0.75rem;">${r.count} productos · ${r.stock} uds · ${r.pct}%</span>
                        </div>
                        <div class="cat-row-bar-wrap">
                            <div class="cat-row-bar" style="width:${r.pct}%"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// ── Toast ─────────────────────────────────────────────────────────────
function showToast(msg) {
    const t = document.getElementById('toastAdmin');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.add('hidden'), 2500);
}

// ── Logout ────────────────────────────────────────────────────────────
function logout() {
    sessionStorage.removeItem('ns_admin');
    window.location.href = 'login.html';
}

// ── Init ──────────────────────────────────────────────────────────────
renderTable();