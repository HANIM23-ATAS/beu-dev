/**
 * BEUShareBox - Modern Vanilla JavaScript SPA
 * Kıdemli Frontend Mimarı Yaklaşımı
 */

// --- Uygulama Durumu (State) ---
const state = {
    products: [],
    filters: {
        category: 'all',
        search: '',
        sort: 'newest'
    },
    theme: localStorage.getItem('theme') || 'light'
};

// --- Seçiciler (Selectors) ---
const elements = {
    productForm: document.getElementById('product-form'),
    productGrid: document.getElementById('product-grid'),
    searchInput: document.getElementById('search-input'),
    categoryFilters: document.getElementById('category-filters'),
    sortSelect: document.getElementById('sort-select'),
    themeToggle: document.getElementById('theme-toggle'),
    imageInput: document.getElementById('image-input'),
    imagePreview: document.getElementById('image-preview'),
    uploadText: document.getElementById('upload-text'),
    totalProducts: document.getElementById('total-products'),
    totalLikes: document.getElementById('total-likes'),
    toastContainer: document.getElementById('toast-container')
};

// --- Başlatma (Initialization) ---
function init() {
    // Verileri yükle
    loadData();
    
    // Temayı uygula
    applyTheme();
    
    // Olay Dinleyicileri
    setupEventListeners();
    
    // İlk Render
    render();
}

// --- Veri Yönetimi ---
function loadData() {
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
        state.products = JSON.parse(savedProducts);
    } else {
        // Örnek veriler (ilk açılış için)
        state.products = [
            {
                id: 1,
                title: 'iPhone 15 Pro',
                description: 'Titanyum tasarım, A17 Pro çip ve gelişmiş kamera sistemi.',
                price: 75000,
                category: 'Elektronik',
                likes: 120,
                comments: ['Harika bir telefon!', 'Fiyatı çok yüksek ama değer.'],
                createdAt: new Date(Date.now() - 86400000).toISOString(),
                image: 'https://picsum.photos/seed/iphone/400/300'
            },
            {
                id: 2,
                title: 'Oversize Hoodie',
                description: '%100 pamuklu, rahat kesim ve şık tasarım.',
                price: 850,
                category: 'Moda',
                likes: 45,
                comments: ['Kumaşı çok kaliteli.'],
                createdAt: new Date(Date.now() - 172800000).toISOString(),
                image: 'https://picsum.photos/seed/hoodie/400/300'
            },
            {
                id: 3,
                title: 'Akıllı Saat Series 9',
                description: 'Sağlık takibi, gelişmiş antrenman özellikleri ve parlak ekran.',
                price: 14500,
                category: 'Elektronik',
                likes: 85,
                comments: [],
                createdAt: new Date(Date.now() - 259200000).toISOString(),
                image: 'https://picsum.photos/seed/watch/400/300'
            },
            {
                id: 4,
                title: 'Nespresso Kahve Makinesi',
                description: 'Tek tuşla mükemmel espresso keyfi. Kompakt ve şık.',
                price: 4200,
                category: 'Ev & Yaşam',
                likes: 30,
                comments: ['Sabahlarımın vazgeçilmezi.'],
                createdAt: new Date(Date.now() - 345600000).toISOString(),
                image: 'https://picsum.photos/seed/coffee/400/300'
            },
            {
                id: 5,
                title: 'Nutuk - M. Kemal Atatürk',
                description: 'Türkiye Cumhuriyeti\'nin kuruluş belgesi ve tarihi bir başyapıt.',
                price: 150,
                category: 'Kitap',
                likes: 500,
                comments: ['Herkesin okuması gereken bir eser.'],
                createdAt: new Date(Date.now() - 432000000).toISOString(),
                image: 'https://picsum.photos/seed/nutuk/400/300'
            },
            {
                id: 6,
                title: 'Profesyonel Yoga Matı',
                description: 'Kaymaz yüzey, 6mm kalınlık ve taşıma askısı dahil.',
                price: 650,
                category: 'Spor',
                likes: 25,
                comments: [],
                createdAt: new Date(Date.now() - 518400000).toISOString(),
                image: 'https://picsum.photos/seed/yoga/400/300'
            },
            {
                id: 7,
                title: 'Logitech MX Master 3S',
                description: 'Hız, hassasiyet ve sessizlik. Profesyoneller için en iyi mouse.',
                price: 3800,
                category: 'Elektronik',
                likes: 60,
                comments: ['Yazılımcılar için birebir.'],
                createdAt: new Date(Date.now() - 604800000).toISOString(),
                image: 'https://picsum.photos/seed/mouse/400/300'
            },
            {
                id: 8,
                title: 'Deri Sırt Çantası',
                description: 'Hakiki deri, laptop bölmeli ve dayanıklı askılar.',
                price: 2400,
                category: 'Moda',
                likes: 18,
                comments: [],
                createdAt: new Date(Date.now() - 691200000).toISOString(),
                image: 'https://picsum.photos/seed/bag/400/300'
            },
            {
                id: 9,
                title: 'Seramik Bitki Saksısı',
                description: 'El yapımı, modern tasarımlı ve drenaj delikli saksı.',
                price: 350,
                category: 'Ev & Yaşam',
                likes: 12,
                comments: ['Evime çok yakıştı.'],
                createdAt: new Date(Date.now() - 777600000).toISOString(),
                image: 'https://picsum.photos/seed/plant/400/300'
            },
            {
                id: 10,
                title: 'Adidas Futbol Topu',
                description: 'Şampiyonlar Ligi resmi maç topu tasarımı. Dayanıklı yapı.',
                price: 1100,
                category: 'Spor',
                likes: 40,
                comments: [],
                createdAt: new Date(Date.now() - 864000000).toISOString(),
                image: 'https://picsum.photos/seed/ball/400/300'
            }
        ];
        saveData();
    }
}

function saveData() {
    localStorage.setItem('products', JSON.stringify(state.products));
}

// --- Render Fonksiyonları ---
function render() {
    renderStats();
    renderProducts();
}

function renderStats() {
    const totalProducts = state.products.length;
    const totalLikes = state.products.reduce((acc, p) => acc + p.likes, 0);
    
    elements.totalProducts.textContent = totalProducts;
    elements.totalLikes.textContent = totalLikes;
}

function renderProducts() {
    // Filtreleme
    let filtered = state.products.filter(p => {
        const matchesCategory = state.filters.category === 'all' || p.category === state.filters.category;
        const matchesSearch = p.title.toLowerCase().includes(state.filters.search.toLowerCase()) || 
                             p.description.toLowerCase().includes(state.filters.search.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Sıralama
    filtered.sort((a, b) => {
        switch (state.filters.sort) {
            case 'price-asc': return a.price - b.price;
            case 'price-desc': return b.price - a.price;
            case 'likes': return b.likes - a.likes;
            case 'newest': 
            default: return new Date(b.createdAt) - new Date(a.createdAt);
        }
    });

    // DOM Güncelleme
    if (filtered.length === 0) {
        elements.productGrid.innerHTML = `
            <div class="empty-state">
                <p>Aradığınız kriterlere uygun ürün bulunamadı.</p>
            </div>
        `;
        return;
    }

    elements.productGrid.innerHTML = filtered.map(product => createProductCard(product)).join('');
}

function createProductCard(product) {
    const date = new Date(product.createdAt).toLocaleDateString('tr-TR');
    const imageSrc = product.image || 'https://picsum.photos/seed/' + product.id + '/400/300';
    
    return `
        <article class="product-card" data-id="${product.id}">
            <div class="card-image">
                <img src="${imageSrc}" alt="${product.title}" loading="lazy">
                <span class="card-category">${product.category}</span>
            </div>
            <div class="card-content">
                <div class="card-header">
                    <h4 class="card-title">${product.title}</h4>
                    <span class="card-price">${product.price} TL</span>
                </div>
                <p class="card-desc">${product.description}</p>
                
                <div class="card-actions">
                    <div class="action-left">
                        <button class="btn-action like-btn" title="Beğen">
                            ❤️ <span>${product.likes}</span>
                        </button>
                        <button class="btn-action comment-toggle" title="Yorumlar">
                            💬 <span>${product.comments.length}</span>
                        </button>
                    </div>
                    <button class="btn-action btn-delete delete-btn" title="Sil">
                        🗑️
                    </button>
                </div>

                <div class="comments-section hidden">
                    <div class="comment-list">
                        ${product.comments.map(c => `<div class="comment-item">${c}</div>`).join('')}
                    </div>
                    <form class="comment-form">
                        <input type="text" placeholder="Yorum yaz..." required>
                        <button type="submit" class="btn-icon">➡️</button>
                    </form>
                </div>
            </div>
        </article>
    `;
}

// --- Olay Dinleyicileri (Event Listeners) ---
function setupEventListeners() {
    // Form Gönderimi
    elements.productForm.addEventListener('submit', handleAddProduct);

    // Arama
    elements.searchInput.addEventListener('input', (e) => {
        state.filters.search = e.target.value;
        renderProducts();
    });

    // Kategori Filtreleme (Event Delegation)
    elements.categoryFilters.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-filter')) {
            // Aktif butonu güncelle
            document.querySelectorAll('.btn-filter').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            
            state.filters.category = e.target.dataset.category;
            renderProducts();
        }
    });

    // Sıralama
    elements.sortSelect.addEventListener('change', (e) => {
        state.filters.sort = e.target.value;
        renderProducts();
    });

    // Tema Değiştirme
    elements.themeToggle.addEventListener('click', toggleTheme);

    // Görsel Önizleme
    elements.imageInput.addEventListener('change', handleImagePreview);

    // Ürün Kartı Etkileşimleri (Event Delegation)
    elements.productGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.product-card');
        if (!card) return;
        
        const id = parseInt(card.dataset.id);

        // Beğeni Butonu
        if (e.target.closest('.like-btn')) {
            handleLike(id);
        }

        // Silme Butonu
        if (e.target.closest('.delete-btn')) {
            handleDelete(id);
        }

        // Yorum Bölümü Aç/Kapat
        if (e.target.closest('.comment-toggle')) {
            const section = card.querySelector('.comments-section');
            section.classList.toggle('hidden');
        }
    });

    // Yorum Gönderme (Event Delegation)
    elements.productGrid.addEventListener('submit', (e) => {
        if (e.target.classList.contains('comment-form')) {
            e.preventDefault();
            const card = e.target.closest('.product-card');
            const id = parseInt(card.dataset.id);
            const input = e.target.querySelector('input');
            handleComment(id, input.value);
            input.value = '';
        }
    });
}

// --- İşleyici Fonksiyonlar (Handlers) ---
function handleAddProduct(e) {
    e.preventDefault();
    
    const title = document.getElementById('title').value;
    const price = parseFloat(document.getElementById('price').value);
    const category = document.getElementById('category').value;
    const description = document.getElementById('description').value;
    const image = elements.imagePreview.src.startsWith('data:') ? elements.imagePreview.src : null;

    const newProduct = {
        id: Date.now(),
        title,
        price,
        category,
        description,
        image,
        likes: 0,
        comments: [],
        createdAt: new Date().toISOString()
    };

    state.products.unshift(newProduct);
    saveData();
    render();
    
    e.target.reset();
    resetImagePreview();
    showToast('Ürün başarıyla paylaşıldı!', 'success');
}

function handleLike(id) {
    const product = state.products.find(p => p.id === id);
    if (product) {
        product.likes++;
        saveData();
        render();
        showToast('Ürün beğenildi!');
    }
}

function handleDelete(id) {
    if (confirm('Bu paylaşımı silmek istediğinize emin misiniz?')) {
        state.products = state.products.filter(p => p.id !== id);
        saveData();
        render();
        showToast('Ürün silindi.', 'error');
    }
}

function handleComment(id, text) {
    const product = state.products.find(p => p.id === id);
    if (product) {
        product.comments.push(text);
        saveData();
        render();
        showToast('Yorum eklendi.');
    }
}

function handleImagePreview(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            elements.imagePreview.src = event.target.result;
            elements.imagePreview.classList.remove('hidden');
            elements.uploadText.classList.add('hidden');
        };
        reader.readAsDataURL(file);
    }
}

function resetImagePreview() {
    elements.imagePreview.src = '';
    elements.imagePreview.classList.add('hidden');
    elements.uploadText.classList.remove('hidden');
}

// --- Tema Yönetimi ---
function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', state.theme);
    applyTheme();
}

function applyTheme() {
    if (state.theme === 'dark') {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
}

// --- Bildirim Sistemi (Toast) ---
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span>${type === 'success' ? '✅' : 'ℹ️'}</span>
        <p>${message}</p>
    `;
    
    elements.toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Uygulamayı Başlat
document.addEventListener('DOMContentLoaded', init);
