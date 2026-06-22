// ── Data ──────────────────────────────────────────────────────────────
    const products = [
        { id:1,  name:'Edición Especial Selección Colombia', category:'Selecciones y Clubes',     price:85000, oldPrice: null, img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780446982/c3d13cf7-1bc7-4b1b-bdef-16d85c9a61f4_gydhsu.png', badge:'new' },
        { id:2,  name:'Club Atlético de Madrid TEP 25/26',    category:'Selecciones y Clubes',     price:85000,  oldPrice:null,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780448819/622e58f3-1c3d-468c-8c6e-9d9b3cf3a389_k2ihdp.png', badge:'new' },
        { id:3,  name:'Selección Portugal local 2026',    category:'Selecciones y Clubes',     price:140000,  oldPrice:null,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780449444/97925b5d-6bc3-4f92-8322-80f5287645ea_ommihu.png', badge:'new' },
        { id:4,  name:'Manchester City TEP 25/26',    category:'Selecciones y Clubes',     price:85000,  oldPrice:null,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780451242/bf13b7f0-c8b5-46d6-b64c-39dbbd2fb56e.png', badge:'new' },
        { id:5,  name:'Liverpool TEP 25/26',    category:'Selecciones y Clubes',     price:85000,  oldPrice:null,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780450737/9628ba51-a19f-41e4-a3dd-0b46187c9094_wafuh5.png', badge:'new' },
        { id:6,  name:'Fútbol Club Barcelona Visitante TEP 25/26',    category:'Selecciones y Clubes',     price:85000,  oldPrice:null,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780451267/d55040d4-3c4f-42c6-ab1a-08cb96d0ab04.png', badge:'new' },
        { id:7,  name:'Club Atlético River Plate Local TEP 25/26',    category:'Selecciones y Clubes',     price:85000,  oldPrice:null,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780451528/badf55c0-60a8-4189-a005-19cf981e58f5.png', badge:'new' },
        { id:8,  name:'París Saint-Germain Local TEP 25/26',    category:'Selecciones y Clubes',     price:85000,  oldPrice:null,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780495148/7b4a66d4-1ec8-49e5-86e7-3893515beb20.png', badge:'new' },
        { id:9,  name:'Selección Inglaterra Local 2026',    category:'Selecciones y Clubes',     price:140000,  oldPrice:null,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780495500/65e0e6fc-e464-402c-8a33-8f4f1fc5887f.png', badge:'new' },
        { id:10,  name:'Selección Argentina Parche Campeon del Mundo Local 2026',    category:'Selecciones y Clubes',     price:160000,  oldPrice:null,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780495627/a9efc241-05af-4f52-8275-fa1783b3a782.png', badge:'new' },
        { id:11,  name:'Selección Portugal Visitante 2026',    category:'Selecciones y Clubes',     price:140000,  oldPrice:null,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780496310/7cd4bfda-1b00-4a19-a01a-c4c4ffed2755.png', badge:'new' },
        { id:12,  name:'Selección Colombia Local 2026',    category:'Selecciones y Clubes',     price:140000,  oldPrice:null,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780496328/a038e99d-2d64-427a-be53-055a8a08c813.png', badge:'new' },
        { id:13,  name:'París Saint-Germain',    category:'Selecciones y Clubes',     price:85000,  oldPrice:null,   img:'', badge:'new' },
        { id:14,  name:'',    category:'Selecciones y Clubes',     price:0,  oldPrice:null,   img:'', badge:'new' },
        { id:15,  name:'',    category:'Selecciones y Clubes',     price:0,  oldPrice:null,   img:'', badge:'new' },
        { id:16,  name:'',    category:'Selecciones y Clubes',     price:0,  oldPrice:null,   img:'', badge:'new' },
        { id:17,  name:'',    category:'Selecciones y Clubes',     price:0,  oldPrice:null,   img:'', badge:'new' },
        { id:18,  name:'',    category:'Selecciones y Clubes',     price:0,  oldPrice:null,   img:'', badge:'new' },

        { id:19,  name:'Nike Air Max Plus 3',     category:'Calzado',  price:60000, oldPrice:80000,  img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780433763/4be9a226-3298-41d1-a077-13ff73cfbdf2_x2m9tr.png', badge:'new' },
        { id:20,  name:'Nike Air Flex Runner Black Purple',  category:'Calzado',  price:0,  oldPrice:null,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780409750/d96d4c91-2371-4afb-8b59-a98e85aebc5b_tkmoz3.png', badge:'new' },
        { id:21,  name:'Street Wave Black Red',   category:'Calzado',  price:50000, oldPrice:null,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780409942/860c4985-261e-40fd-8814-c591be648a6c_kijcux.png', badge:'new' },
        { id:22,  name:'Gato Fusion Pro IC',   category:'Calzado',  price:58000, oldPrice:88000,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780410370/d4db219f-ac4e-4721-8c8a-4a8cab85b46b_kmiqpk.png', badge:'new' },
        { id:23,  name:'Gato Vortex Pro IC',   category:'Calzado',  price:58000, oldPrice:88000,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780411348/82bd22cf-1749-4182-8b12-d9b2bfcddb57.png', badge:'new' },
        { id:24, name:'Gato Aqualux Pro IC',   category:'Calzado',  price:58000, oldPrice:88000,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780411708/Captura_de_pantalla_2026-06-02_094716_l1qppu.png', badge:'new' },
        { id:25, name:'Vans Knu Skool',   category:'Calzado',  price:50000, oldPrice:null,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780433696/dcf122ef-5e00-4ce0-bb3b-dd964045cbc9.png', badge:'new' },
        { id:26, name:'Bota Caterpillar Cafe',   category:'Calzado',  price:80000, oldPrice:160000,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780442432/decb22c6-6cb1-4db6-86d3-0c6ed9844501.png', badge:'new' },
        { id:27, name:'Bota Caterpillar Negra',   category:'Calzado',  price:80000, oldPrice:160000,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780442965/f7f93e92-7ed3-4a25-b258-6fc540e468a1.png', badge:'new' },
        { id:28, name:'Bota Caterpillar Miel',   category:'Calzado',  price:80000, oldPrice:160000,   img:'https://res.cloudinary.com/dduscfbt6/image/upload/q_auto/f_auto/v1780443940/77aee274-d736-45fa-aa05-cf9bd30f76f5.png', badge:'new' },
        
    ];
    
    let cart = [];
    let liked = new Set();
    let currentFilter = 'all';
    const fmt = n => '$' + n.toLocaleString('es-CO');
    // ── Render products ───────────────────────────────────────────────────
    function renderProducts(filter = 'all') {
        const grid = document.getElementById('productGrid');
        const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
        grid.innerHTML = '';
        filtered.forEach((p, i) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.transitionDelay = `${i * 60}ms`;

        card.innerHTML = `
            <div class="product-img">
                ${p.badge ? `<span class="product-badge ${p.badge === 'new' ? 'new' : ''}">${p.badge === 'new' ? 'Nuevo' : 'Oferta'}</span>` : ''}
                <img src="${p.img}" style="width:100%; height:100%; object-fit:cover;" />
                <div class="product-overlay">
                    <button class="add-cart-btn" onclick="addToCart(${p.id})">Añadir al carrito</button>
                </div>
            </div>

            <div class="product-info">
            <p class="product-category">${p.category}</p>
            <p class="product-name">${p.name}</p>
            <div class="product-footer">
                <div class="product-price">
                ${fmt(p.price)}
                ${p.oldPrice ? `<span class="old">${fmt(p.oldPrice)}</span>` : ''}
                </div>
            </div>
            </div>
        `;
        grid.appendChild(card);
        setTimeout(() => card.classList.add('visible'), 20 + i * 60);
        });
    }
    function filterProducts(filter, tabEl) {
        currentFilter = filter;
        renderProducts(filter);
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        if (tabEl) tabEl.classList.add('active');
        document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    }
    // ── Cart ──────────────────────────────────────────────────────────────
    function addToCart(id) {
        const p = products.find(x => x.id === id);
        const existing = cart.find(x => x.id === id);
        if (existing) existing.qty++;
        else cart.push({ ...p, qty: 1 });
        updateCart();
        showToast(`"${p.name}" añadido al carrito ✓`);
        bumpCartCount();
    }
    function removeFromCart(id) {
        cart = cart.filter(x => x.id !== id);
        updateCart();
    }
    function changeQty(id, delta) {
        const item = cart.find(x => x.id === id);
        if (!item) return;
        item.qty += delta;
        if (item.qty <= 0) removeFromCart(id);
        else updateCart();
    }
    function updateCart() {
        const itemsEl = document.getElementById('cartItems');
        const countEl = document.getElementById('cartCount');
        const totalEl = document.getElementById('cartTotal');
        const totalItems = cart.reduce((s, x) => s + x.qty, 0);
        const totalPrice = cart.reduce((s, x) => s + x.price * x.qty, 0);
        countEl.textContent = totalItems;
        totalEl.textContent = fmt(totalPrice);
        if (cart.length === 0) {
        itemsEl.innerHTML = '<div class="cart-empty">Tu carrito está vacío.<br>¡Empieza a explorar! 🛍️</div>';
        return;
        }
        itemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-img">
                ${item.img ? `<img src="${item.img}" style="width:100%; height:100%; object-fit:cover;" />` : `<span style="font-size:2rem;">${item.emoji}</span>`}
            </div>
            <div class="cart-item-info">
            <p class="cart-item-name">${item.name}</p>
            <p class="cart-item-price">${fmt(item.price)}</p>
            <div class="cart-item-qty">
                <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
                <span class="qty-val">${item.qty}</span>
                <button class="qty-btn" onclick="changeQty(${item.id}, +1)">+</button>
            </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">✕</button>
        </div>
    </div>
        `).join('');
    }
    function toggleCart() {
        const sidebar = document.getElementById('cartSidebar');
        const overlay = document.getElementById('overlay');
        sidebar.classList.toggle('open');
        overlay.classList.toggle('show');
    }
    function bumpCartCount() {
        const el = document.getElementById('cartCount');
        el.classList.add('bump');
        setTimeout(() => el.classList.remove('bump'), 300);
    }
    // ── Toast ─────────────────────────────────────────────────────────────
    function showToast(msg) {
        const t = document.getElementById('toast');
        t.textContent = msg;
        t.classList.add('show');
        setTimeout(() => t.classList.remove('show'), 2500);
    }
    // ── Navbar scroll ─────────────────────────────────────────────────────
    window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 80);

    const hero = document.querySelector('.hero');
    const heroContent = hero.querySelector('div');
    const opacity = Math.max(0, 1 - (window.scrollY / (hero.offsetHeight * 0.6)));
    hero.style.opacity = opacity;
});

    // Fade hero al hacer scroll
    const hero = document.querySelector('.hero');
    const opacity = Math.max(0, 1 - (window.scrollY / (hero.offsetHeight * 0.6)));
    hero.style.opacity = opacity;

    // ── Scroll helper ─────────────────────────────────────────────────────
    function scrollToProducts() {
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    }
    // ── Init ──────────────────────────────────────────────────────────────
    renderProducts();
    function finalizarCompra() {
    if (cart.length === 0) {
        showToast('Tu carrito está vacío 🛍️');
        return;
    }

    let mensaje = '🛍️ *Pedido Nextstep Wear*\n\n';
    cart.forEach(item => {
        mensaje += `• ${item.name} x${item.qty} — ${fmt(item.price * item.qty)}\n`;
    });
    const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
    mensaje += `\n💰 *Total: ${fmt(total)}*`;

    const numero = '573123283123'; // ← numero de la empresa  
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
}
function irLogin() {
    window.location.href = "login.html";
}
    updateCart();
