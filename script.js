/* 
   NEONSHOP MAIN SCRIPT 
   Restored and Optimized
*/

// --- DATA: FEATURES (Home Page) ---
const featureData = {
    security: {
        title: "Güvenli Ödeme",
        icon: '<i class="fas fa-shield-alt"></i>',
        text: "NeonShop, en son teknoloji 256-bit SSL şifreleme altyapısı kullanır. Kredi kartı bilgileriniz sistemimizde saklanmaz ve doğrudan banka altyapısı ile işlenir. 3D Secure ile güvenli alışverişin keyfini çıkarın."
    },
    quality: {
        title: "Premium Kalite",
        icon: '<i class="fas fa-gem"></i>',
        text: "Ürünlerimiz, sürdürülebilir kaynaklardan elde edilen en kaliteli kumaşlar ve malzemeler kullanılarak üretilir. Her bir dikiş, geleceğin modasını yansıtacak şekilde özenle tasarlanır ve kalite kontrol testlerinden geçer."
    },
    delivery: {
        title: "Hızlı Teslimat",
        icon: '<i class="fas fa-rocket"></i>',
        text: "Zamanınızın değerli olduğunu biliyoruz. Hafta içi saat 15:00'a kadar verdiğiniz siparişler aynı gün özenle paketlenir ve kargoya teslim edilir. Anlaşmalı kargo firmalarımızla en kısa sürede kapınızdayız."
    }
};

// --- DATA: PRODUCTS (Shop Page) ---
const products = [
    // --- ERKEK (Men) ---
    // Suits
    { id: 101, name: "Neon Slim Suit", category: "suits", gender: "men", price: 2499.99, image: "https://images.unsplash.com/photo-1594938298603-c8148c472f81?auto=format&fit=crop&w=500&q=80" , stock: 12},
    { id: 102, name: "Cyber Tuxedo", category: "suits", gender: "men", price: 3200.00, image: "https://images.unsplash.com/photo-1593030761757-71bd90dbe3e4?auto=format&fit=crop&w=500&q=80" },
    // Hoodies
    { id: 103, name: "Glitch Hoodie", category: "hoodies", gender: "men", price: 850.00, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=80" },
    { id: 104, name: "Night Runner", category: "hoodies", gender: "men", price: 920.00, image: "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=500&q=80" },
    // Pants
    { id: 105, name: "Tech Cargo Pants", category: "pants", gender: "men", price: 1100.00, image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=500&q=80" },
    // Shoes
    { id: 106, name: "Future Kicks", category: "shoes", gender: "men", price: 1800.00, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80" },

    // --- KADIN (Women) ---
    // Tops
    { id: 201, name: "Holo Crop Top", category: "tops", gender: "women", price: 450.00, image: "https://images.unsplash.com/photo-1540221652346-e5dd6b50f3e7?auto=format&fit=crop&w=500&q=80", combinationId: 203 },
    { id: 202, name: "Laser Cut Blouse", category: "tops", gender: "women", price: 600.00, image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=500&q=80" },
    // Pants
    { id: 203, name: "Neon Leggings", category: "pants", gender: "women", price: 550.00, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=80", combinationId: 204 },
    // Shoes
    { id: 204, name: "Stellar Heels", category: "shoes", gender: "women", price: 1250.00, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=500&q=80" },
    // Bags
    { id: 205, name: "Cyber Tote", category: "bags", gender: "women", price: 900.00, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=80" },
    // Accessories
    { id: 206, name: "LED Glasses", category: "accessories", gender: "women", price: 300.00, image: "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?auto=format&fit=crop&w=500&q=80" },

    // --- YENİ EKLENENLER (HER KATEGORİ İÇİN) ---

    // --- ERKEK ---
    { id: 910, name: "Matrix Trench Coat", category: "tops", gender: "men", price: 3500.00, image: "https://images.unsplash.com/photo-1548126032-079a0fb4f96c?auto=format&fit=crop&w=500&q=80", combinationId: 106 },
    { id: 911, name: "Cyberpunk Joggers", category: "pants", gender: "men", price: 1200.00, image: "https://images.unsplash.com/photo-1552160753-117159d453fc?auto=format&fit=crop&w=500&q=80" },
    { id: 912, name: "Neon Soul Sneakers", category: "shoes", gender: "men", price: 2100.00, image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=500&q=80" },
    { id: 913, name: "Executive Tech Suit", category: "suits", gender: "men", price: 4500.00, image: "https://images.unsplash.com/photo-1594938328670-2e861d9a2491?auto=format&fit=crop&w=500&q=80", combinationId: 912 },
    { id: 914, name: "Night Ops Hoodie", category: "hoodies", gender: "men", price: 950.00, image: "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?auto=format&fit=crop&w=500&q=80" },
    { id: 915, name: "Tactical Sling Bag", category: "bags", gender: "men", price: 750.00, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80" },
    { id: 916, name: "Void Black Scent", category: "perfumes", gender: "men", price: 1850.00, image: "https://images.unsplash.com/photo-1523293188086-fb430abb4870?auto=format&fit=crop&w=500&q=80" },

    // Men Accessories
    { id: 918, name: "Cyber Steel Watch", category: "accessories", gender: "men", price: 2500.00, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=500&q=80" },
    { id: 919, name: "Carbon Leather Wallet", category: "accessories", gender: "men", price: 850.00, image: "https://images.unsplash.com/photo-1627123424574-181ce5171c98?auto=format&fit=crop&w=500&q=80" },
    { id: 930, name: "Tactical Belt", category: "accessories", gender: "men", price: 450.00, image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=500&q=80" },

    // --- KADIN ---
    { id: 920, name: "Holographic Jacket", category: "tops", gender: "women", price: 2200.00, image: "https://images.unsplash.com/photo-1554568218-0f1715e72254?auto=format&fit=crop&w=500&q=80" },
    { id: 921, name: "High-Waist Tech", category: "pants", gender: "women", price: 1350.00, image: "https://images.unsplash.com/photo-1506152983158-b4a74a01c721?auto=format&fit=crop&w=500&q=80" },
    { id: 922, name: "Gravity Boots", category: "shoes", gender: "women", price: 2800.00, image: "https://images.unsplash.com/photo-1606708761139-397a6f238da2?auto=format&fit=crop&w=500&q=80" },
    { id: 923, name: "Future Corp Suit", category: "suits", gender: "women", price: 3900.00, image: "https://images.unsplash.com/photo-1563178406-4cdc2923acbc?auto=format&fit=crop&w=500&q=80" },
    { id: 924, name: "Crop Glitch Hoodie", category: "hoodies", gender: "women", price: 890.00, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=500&q=80" },
    { id: 925, name: "Neon Clutch", category: "bags", gender: "women", price: 1100.00, image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=500&q=80" },
    { id: 926, name: "Electric Rose", category: "perfumes", gender: "women", price: 2100.00, image: "https://images.unsplash.com/photo-1594035910387-fea4779426e9?auto=format&fit=crop&w=500&q=80" },
    { id: 927, name: "Cyber Choker", category: "accessories", gender: "women", price: 450.00, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=500&q=80" },

    // Women Accessories
    { id: 928, name: "Retro Sunglasses", category: "accessories", gender: "women", price: 650.00, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80" },
    { id: 929, name: "Crystal Cuff Bracelet", category: "accessories", gender: "women", price: 550.00, image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=500&q=80" },
    { id: 931, name: "Diamond Pendant", category: "accessories", gender: "women", price: 1200.00, image: "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&w=500&q=80" },
    { id: 932, name: "Rose Gold Smartwatch", category: "accessories", gender: "women", price: 2800.00, image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=500&q=80" }
];

// --- STATE MANAGEMENT ---
// --- STATE MANAGEMENT ---
// --- STATE MANAGEMENT ---
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let currentGender = localStorage.getItem('activeGender') || 'men';
let currentCategory = localStorage.getItem('activeCategory') || 'all';
let currentSearch = '';
let currentSort = 'default';

// --- NAVIGATION ---
function navigateToShop() {
    // Reset to default: men, all categories
    localStorage.setItem('activeGender', 'men');
    localStorage.setItem('activeCategory', 'all');
    window.location.href = 'shop.html';
}

function goToProduct(id) {
    window.location.href = `product.html?id=${id}`;
}

// --- HOME PAGE FEATURES ---
function openFeatureModal(type) {
    const modal = document.getElementById('featureModalOverlay');
    const content = document.getElementById('featureModalContent');
    const title = document.getElementById('modalTitle');
    const desc = document.getElementById('modalDesc');
    const icon = document.getElementById('modalIcon');
    const data = featureData[type];

    if (data && modal) {
        title.innerText = data.title;
        desc.innerText = data.text;
        icon.innerHTML = data.icon;

        modal.classList.add('open');
        content.style.animation = 'none';
        content.offsetHeight; /* trigger reflow */
        content.style.animation = 'modalPop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    }
}

function closeFeatureModal() {
    const modal = document.getElementById('featureModalOverlay');
    if (modal) {
        modal.classList.remove('open');
    }
}

function closeGenericModal() {
    const modal = document.getElementById('genericModal');
    if (modal) {
        modal.classList.remove('open');
    }
}

// --- SHOP PAGE BACKGROUND ---
function createFloatingShapes() {
    const container = document.getElementById('shopBg');
    if (!container) return;

    container.innerHTML = '';
    // Shopping related icons
    const shapes = [
        'fa-shopping-bag',
        'fa-shopping-cart',
        'fa-tshirt',
        'fa-tag',
        'fa-percent',
        'fa-gift',
        'fa-credit-card',
        'fa-gem',
        'fa-star'
    ];

    // Increased count for fuller look
    const shapeCount = window.innerWidth <= 768 ? 10 : 50;
    for (let i = 0; i < shapeCount; i++) {
        const div = document.createElement('div');
        div.className = 'floating-shape';

        const randomIcon = shapes[Math.floor(Math.random() * shapes.length)];
        div.innerHTML = `<i class="fas ${randomIcon}"></i>`;

        // Full page coverage
        div.style.left = Math.random() * 100 + 'vw';
        div.style.top = Math.random() * 100 + 'vh';
        div.style.fontSize = Math.random() * 3 + 1.5 + 'rem'; // Slightly larger
        div.style.animationDuration = Math.random() * 15 + 10 + 's';
        div.style.animationDelay = Math.random() * 5 + 's';
        div.style.opacity = Math.random() * 0.2 + 0.1;

        container.appendChild(div);
    }
}

function updateBackgroundTheme(gender) {
    const container = document.getElementById('shopBg');
    if (!container) return;

    if (gender === 'women') {
        // Red / Pink Theme
        container.style.background = 'radial-gradient(circle at center, #ff2e63 0%, #5a1020 100%)';
    } else {
        // Purple / Blue Theme (Default)
        container.style.background = 'radial-gradient(circle at center, #7b58e6 0%, #6647C3 100%)';
    }
}

// --- WISHLIST LOGIC ---
function toggleWishlist(id, btn) {
    const index = wishlist.indexOf(id);
    if (index > -1) {
        wishlist.splice(index, 1);
        if (btn) btn.classList.remove('active');
        showToast('Favorilerden çıkarıldı');
    } else {
        wishlist.push(id);
        if (btn) btn.classList.add('active');
        showToast('Favorilere eklendi');
        if (btn) createHeartExplosion(btn);
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    // If we are in profile favorites section, refresh it
    const modal = document.getElementById('genericModal');
    if (modal && modal.classList.contains('open') && document.getElementById('genericModalTitle').innerText === 'Favorilerim') {
        openProfileSection('favorites'); // Refresh
    }
}

function createHeartExplosion(btn) {
    const rect = btn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Create 4-5 small hearts
    for (let i = 0; i < 5; i++) {
        const heart = document.createElement('i');
        heart.className = 'fas fa-heart';
        heart.style.position = 'fixed';
        heart.style.left = centerX + 'px';
        heart.style.top = centerY + 'px';
        heart.style.color = '#ff2e63';
        heart.style.fontSize = '12px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '10001';
        heart.style.transition = 'all 0.6s ease-out';

        document.body.appendChild(heart);

        // Random direction
        const angle = Math.random() * Math.PI * 2;
        const dist = 30 + Math.random() * 20;

        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist;

        requestAnimationFrame(() => {
            heart.style.transform = `translate(${tx}px, ${ty}px) scale(0)`;
            heart.style.opacity = '0';
        });

        setTimeout(() => heart.remove(), 600);
    }
}

// Reusable toast (simple version if not exists)
let _toastTimer = null;
function showToast(msg) {
    // Check if toast element exists, if not create
    let toast = document.getElementById('appToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'appToast';
        toast.style.position = 'fixed';
        toast.style.bottom = '20px';
        toast.style.left = '50%';
        toast.style.transform = 'translate(-50%, 100px)';
        toast.style.background = 'rgba(0,0,0,0.9)';
        toast.style.color = '#fff';
        toast.style.padding = '10px 20px';
        toast.style.borderRadius = '20px';
        toast.style.border = '1px solid var(--primary-cyan)';
        toast.style.zIndex = '10000';
        toast.style.transition = 'transform 0.3s';
        document.body.appendChild(toast);
    }
    if (_toastTimer) clearTimeout(_toastTimer);
    toast.innerText = msg;
    toast.style.transform = 'translate(-50%, 0)';
    _toastTimer = setTimeout(() => {
        toast.style.transform = 'translate(-50%, 100px)';
        _toastTimer = null;
    }, 2000);
}

// --- SHOP PAGE LOGIC ---
const productsGrid = document.getElementById('productsGrid');

if (productsGrid) {
    renderProducts();
    setupCategoryListeners();
    setupGenderListeners();
    setupSearchSortListeners(); // New listener setup
    createFloatingShapes(); // Start animation
}

function setupSearchSortListeners() {
    const searchInput = document.querySelector('.search-bar input');
    const searchBtn = document.querySelector('.search-bar button');

    // Sort dropdown logic
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderProducts();
        });
    }

    if (searchInput) {
        // Create search history dropdown
        let historyDropdown = document.getElementById('searchHistoryDropdown');
        if (!historyDropdown) {
            historyDropdown = document.createElement('div');
            historyDropdown.id = 'searchHistoryDropdown';
            historyDropdown.className = 'search-history-dropdown';
            searchInput.parentElement.appendChild(historyDropdown);
        }

        function getSearchHistory() {
            return JSON.parse(localStorage.getItem('searchHistory')) || [];
        }

        function saveSearchHistory(term) {
            if (!term || term.length < 2) return;
            let history = getSearchHistory();
            history = history.filter(h => h.toLowerCase() !== term.toLowerCase());
            history.unshift(term);
            if (history.length > 8) history = history.slice(0, 8);
            localStorage.setItem('searchHistory', JSON.stringify(history));
        }

        function showSearchHistory() {
            const history = getSearchHistory();
            if (history.length === 0) {
                historyDropdown.style.display = 'none';
                return;
            }
            historyDropdown.innerHTML = '<div class="search-history-title"><i class="fas fa-history"></i> Son Aramalar <span id="clearSearchHistory" style="cursor:pointer; color:#ff2e63; font-size:0.8rem;">Temizle</span></div>'
                + history.map(h => '<div class="search-history-item"><i class="fas fa-search" style="opacity:0.4; margin-right:8px; font-size:0.8rem;"></i>' + h + '</div>').join('');
            historyDropdown.style.display = 'block';

            historyDropdown.querySelectorAll('.search-history-item').forEach(item => {
                item.addEventListener('click', () => {
                    searchInput.value = item.textContent.trim();
                    currentSearch = item.textContent.trim().toLowerCase();
                    renderProducts();
                    historyDropdown.style.display = 'none';
                });
            });

            const clearBtn = document.getElementById('clearSearchHistory');
            if (clearBtn) {
                clearBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    localStorage.removeItem('searchHistory');
                    historyDropdown.style.display = 'none';
                });
            }
        }

        searchInput.addEventListener('focus', showSearchHistory);

        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value.toLowerCase();
            renderProducts();
            if (e.target.value.length === 0) {
                showSearchHistory();
            } else {
                historyDropdown.style.display = 'none';
            }
        });

        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && searchInput.value.trim()) {
                saveSearchHistory(searchInput.value.trim());
                historyDropdown.style.display = 'none';
            }
        });

        searchInput.addEventListener('blur', () => {
            setTimeout(() => {
                if (searchInput.value.trim()) {
                    saveSearchHistory(searchInput.value.trim());
                }
                historyDropdown.style.display = 'none';
            }, 200);
        });
    }
}

function renderProducts() {
    if (!productsGrid) return;
    productsGrid.innerHTML = '';

    let filtered = products.filter(p => {
        const genderMatch = p.gender === currentGender;
        const catMatch = currentCategory === 'all' || p.category === currentCategory;
        const searchMatch = p.name.toLowerCase().includes(currentSearch);
        return genderMatch && catMatch && searchMatch;
    });

    // Sort Logic
    if (currentSort === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (filtered.length === 0) {
        productsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 50px;">Bu kriterlere uygun ürün bulunamadı.</div>';
        return;
    }

    filtered.forEach(product => {
        const isWishlisted = wishlist.includes(product.id);
        const card = document.createElement('div');
        card.className = 'product-card';
        // Make the whole card clickable to go to details, or just buttons
        card.onclick = (e) => {
            // Prevent if clicked on button or wishlist button
            if (!e.target.closest('button') && !e.target.closest('.wishlist-btn')) goToProduct(product.id);
        };

        card.innerHTML = `
            <div class="card-badge">YENİ</div>
            ${product.stock !== undefined && product.stock <= 5 ? `<div class="stock-badge">${product.stock === 0 ? 'Tükendi' : 'Son ' + product.stock + ' adet!'}</div>` : ''}
            <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id}, this)">
                <i class="fas fa-heart"></i>
            </button>
            <div class="product-img-box">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <span class="product-price">${product.price.toFixed(2)} TL</span>
                <button class="add-btn" onclick="goToProduct(${product.id})">
                    <i class="fas fa-search"></i> İncele
                </button>
            </div>
        `;

        // 3D Tilt Effect (desktop only)
        if (window.innerWidth > 768) card.addEventListener('mousemove', (e) => {
            // Disable transition for instant follow
            card.style.transition = 'transform 0.05s linear';

            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Limit rotation to +/- 15 degrees
            const rotateX = ((y - centerY) / centerY) * -15;
            const rotateY = ((x - centerX) / centerX) * 15;

            // Apply dynamic transform
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;

            // Add gloss effect dynamically if not present
            let gloss = card.querySelector('.gloss');
            if (!gloss) {
                gloss = document.createElement('div');
                gloss.className = 'gloss';
                gloss.style.background = 'radial-gradient(circle at top left, rgba(255,255,255,0.4), transparent 70%)';
                gloss.style.position = 'absolute';
                gloss.style.top = '0';
                gloss.style.left = '0';
                gloss.style.width = '100%';
                gloss.style.height = '100%';
                gloss.style.pointerEvents = 'none';
                gloss.style.mixBlendMode = 'overlay';
                gloss.style.zIndex = '5';
                gloss.style.opacity = '0';
                gloss.style.transition = 'opacity 0.3s';
                card.appendChild(gloss);

                // Force reflow
                void gloss.offsetWidth;
                gloss.style.opacity = '1';
            }

            // Move gloss opposite to rotation for realism
            // enhanced gloss movement
            gloss.style.transform = `translateX(${rotateY * 2}px) translateY(${rotateX * 2}px)`;
        });

        if (window.innerWidth > 768) card.addEventListener('mouseleave', () => {
            // Reset transform with smooth transition
            card.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale(1)`;

            const gloss = card.querySelector('.gloss');
            if (gloss) {
                gloss.style.opacity = '0';
                setTimeout(() => gloss.remove(), 300);
            }
        });

        productsGrid.appendChild(card);
    });
}

function setupCategoryListeners() {
    const buttons = document.querySelectorAll('.cat-btn');

    // Set initial active
    buttons.forEach(b => {
        if (b.getAttribute('data-cat') === currentCategory) {
            b.classList.add('active');
        } else {
            b.classList.remove('active');
        }
    });

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.getAttribute('data-cat');
            localStorage.setItem('activeCategory', currentCategory);
            renderProducts();
        });
    });
}

function setupGenderListeners() {
    const buttons = document.querySelectorAll('.gender-btn');

    const styleButtons = () => {
        buttons.forEach(btn => {
            const gender = btn.getAttribute('data-gender');
            if (gender === currentGender) {
                if (gender === 'women') {
                    btn.style.background = '#ff2e63';
                    btn.style.color = '#fff';
                } else {
                    btn.style.background = '#00e5ff';
                    btn.style.color = '#000';
                }
            } else {
                btn.style.background = '#111';
                btn.style.color = '#fff';
            }
        });
    };

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            currentGender = btn.getAttribute('data-gender');
            localStorage.setItem('activeGender', currentGender);
            styleButtons(); // Update styles
            updateBackgroundTheme(currentGender); // Change BG
            renderProducts();
        });
    });

    // Set initial state
    styleButtons();
    updateBackgroundTheme(currentGender);
}

// --- CART LOGIC ---
function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    if (sidebar) sidebar.classList.toggle('open');

    if (overlay) {
        if (sidebar && sidebar.classList.contains('open')) {
            overlay.style.display = 'block';
            setTimeout(() => overlay.style.opacity = '1', 10);
        } else {
            overlay.style.opacity = '0';
            setTimeout(() => overlay.style.display = 'none', 300);
        }
    }
}

// Updated addToCart to handle Options and Qty
// Updated addToCart to handle Options and Qty
function addToCart(id, options = null, qty = 1, triggerBtn = null) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    // Generate a unique ID for the cart item based on options to separate variations
    const optionsKey = options ? JSON.stringify(options) : 'default';
    const existing = cart.find(item => item.id === id && JSON.stringify(item.options || 'default') === optionsKey);

    if (existing) {
        existing.quantity += qty;
    } else {
        cart.push({
            ...product,
            quantity: qty,
            options: options,
            cartItemId: Date.now() + Math.random() // Unique ID
        });
    }

    updateCart();

    // FLY TO CART ANIMATION
    // Priority: Explicit triggerBtn > Event Button > null
    let btn = triggerBtn;

    // Try to find from event if not provided
    if (!btn && typeof event !== 'undefined' && event && event.target) {
        // Safe check for closest if target is element
        if (event.target instanceof Element) {
            btn = event.target.closest('button');
        }
    }

    if (btn) {
        animateFlyToCart(btn, product.image);
    } else {
        showGlobalToast(`Sebete eklendi: ${product.name}`);
    }
}

function animateFlyToCart(btn, imgSrc) {
    const cartIcon = document.querySelector('.cart-icon .fa-shopping-cart');
    if (!cartIcon) return;

    // Robust Implementation: Single Image, Fixed Positioning
    const flyer = document.createElement('img');
    flyer.src = imgSrc;
    flyer.style.position = 'fixed';

    // Starting Appearance (Large & Round-ish)
    flyer.style.width = '80px';
    flyer.style.height = '80px';
    flyer.style.borderRadius = '20px';
    flyer.style.objectFit = 'cover';
    flyer.style.zIndex = '10000'; // Very high z-index
    flyer.style.pointerEvents = 'none';
    flyer.style.opacity = '1';
    flyer.style.boxShadow = '0 0 15px rgba(0, 229, 255, 0.6)';

    // Start Config
    const btnRect = btn.getBoundingClientRect();
    const startLeft = btnRect.left + (btnRect.width / 2) - 40;
    const startTop = btnRect.top + (btnRect.height / 2) - 40;

    flyer.style.left = startLeft + 'px';
    flyer.style.top = startTop + 'px';

    // Liquid Style Init
    flyer.style.borderRadius = '50%';
    flyer.style.filter = 'drop-shadow(0 0 10px rgba(0, 229, 255, 0.8))';

    // Transition Setup for Liquid Flow
    // We strive for a 'gooey' effect using rapid border-radius changes and stretching
    flyer.style.transition = `
        top 0.8s cubic-bezier(0.55, 0.085, 0.68, 0.53), 
        left 0.8s cubic-bezier(0.55, 0.085, 0.68, 0.53),
        width 0.8s ease-in,
        height 0.8s ease-in,
        border-radius 0.8s ease-in-out,
        transform 0.8s ease-in-out,
        opacity 0.8s ease-in
    `;

    document.body.appendChild(flyer);

    // End Config
    const cartRect = cartIcon.getBoundingClientRect();
    const endLeft = cartRect.left + (cartRect.width / 2) - 10;
    const endTop = cartRect.top + (cartRect.height / 2) - 10;

    // Execute Transition
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            flyer.style.left = endLeft + 'px';
            flyer.style.top = endTop + 'px';

            // Turn into a liquid stream/droplet
            flyer.style.width = '10px';
            flyer.style.height = '40px'; // Stretch
            flyer.style.borderRadius = '40% 40% 60% 60%'; // Drop shape
            flyer.style.transform = 'scale(0.5) rotate(180deg)'; // Flow into cart
            flyer.style.opacity = '0.7';
        });
    });

    // Cleanup
    setTimeout(() => {
        flyer.style.opacity = '0';
        setTimeout(() => {
            flyer.remove();
            // Shake Cart Icon - Splash effect
            const cartBadge = document.getElementById('cartCount');
            if (cartBadge) {
                cartBadge.classList.remove('pulse-anim');
                void cartBadge.offsetWidth;
                cartBadge.classList.add('pulse-anim');
            }
        }, 100);
    }, 700);
}



function showGlobalToast(msg) {
    // Check if toast element exists, if not create
    let toast = document.getElementById('globalToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'globalToast';
        toast.className = 'global-toast';
        toast.innerHTML = `<i class="fas fa-shopping-bag"></i> <span id="toastMsg"></span>`;
        document.body.appendChild(toast);
    }
    document.getElementById('toastMsg').innerText = msg;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}


function updateCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    const countEl = document.getElementById('cartCount');
    const itemsEl = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');

    if (countEl) {
        const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        countEl.innerText = totalCount;
        countEl.classList.remove('pulse-count');
        void countEl.offsetWidth;
        countEl.classList.add('pulse-count');
    }

    if (itemsEl && totalEl) {
        itemsEl.innerHTML = '';
        let totalPrice = 0;
        if (cart.length === 0) {
            itemsEl.innerHTML = '<div class="empty-cart-msg">Sepetin boş, hemen doldur!</div>';
        } else {
            cart.forEach((item, index) => {
                let itemTotal = item.price * item.quantity;

                // Format options text
                let optionsText = '';
                if (item.options) {
                    if (item.options.size) optionsText += ` | ${item.options.size}`;
                    if (item.options.color) optionsText += ` | ${item.options.color}`;
                    if (item.options.isGift) {
                        optionsText += ` | <i class="fas fa-gift" style="color:#ff2e63;"></i> Hediye Paketi`;
                        itemTotal += (20 * item.quantity); // Add gift price
                    }
                }

                totalPrice += itemTotal;

                const itemEl = document.createElement('div');
                itemEl.className = 'cart-item';
                itemEl.style.cssText = 'display: flex; gap: 10px; padding: 10px; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.05);';

                itemEl.innerHTML = `
                    <div style="width: 50px; height: 50px; border-radius: 5px; overflow: hidden; cursor: pointer;" onclick="goToProduct(${item.id})">
                        <img src="${item.image}" style="width: 100%; height: 100%; object-fit: cover;">
                    </div>
                    <div style="flex: 1;">
                        <div style="font-size: 0.9rem; font-weight: bold; color: #fff; cursor: pointer;" onclick="goToProduct(${item.id})">${item.name}</div>
                        <div style="font-size: 0.8rem; color: #aaa; margin-top:2px;">${item.price.toFixed(2)} TL ${optionsText}</div>
                        
                        <!-- Qty Controls -->
                        <div style="display: flex; align-items: center; gap: 8px; margin-top: 5px;">
                            <button onclick="updateCartItemQty(${index}, -1)" style="width:20px; height:20px; background:#222; border:1px solid #444; color:#fff; cursor:pointer;">-</button>
                            <span style="font-size:0.9rem; font-weight:bold; color:#fff;">${item.quantity}</span>
                            <button onclick="updateCartItemQty(${index}, 1)" style="width:20px; height:20px; background:#222; border:1px solid #444; color:#fff; cursor:pointer;">+</button>
                        </div>
                        
                        ${item.options && item.options.isGift ? '<div style="font-size:0.7rem; color:#ff2e63; margin-top:2px;">+20 TL Hediye Paketi</div>' : ''}
                    </div>
                    
                    <!-- Trash Icon with Hover Effect -->
                    <button onclick="removeFromCartIndex(${index})" class="cart-remove-btn" style="background: none; border: none; color: #ff2e63; cursor: pointer; transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.2)'" onmouseout="this.style.transform='scale(1)'">
                        <i class="fas fa-trash"></i>
                    </button>
                `;
                itemsEl.appendChild(itemEl);
            });
        }
        totalEl.innerText = totalPrice.toFixed(2) + " TL";
    }
}

function updateCartItemQty(index, delta) {
    if (cart[index]) {
        cart[index].quantity += delta;
        if (cart[index].quantity < 1) cart[index].quantity = 1;
        updateCart();
    }
}

function removeFromCartIndex(index) {
    cart.splice(index, 1);
    updateCart();
}

function removeFromCart(id) {
    // Deprecated in favor of Index to handle duplicates with diff options
    // But keeping for backward compatibility if needed
    const idx = cart.findIndex(item => item.id === id);
    if (idx > -1) {
        cart.splice(idx, 1);
        updateCart();
    }
}

// --- PROFILE SIDEBAR ---
function toggleProfile() {
    const sidebar = document.getElementById('profileSidebar');
    const overlay = document.getElementById('profileOverlay');
    if (sidebar) sidebar.classList.toggle('open');
    if (overlay) {
        if (sidebar && sidebar.classList.contains('open')) {
            overlay.style.display = 'block';
            setTimeout(() => overlay.style.opacity = '1', 10);
        } else {
            overlay.style.opacity = '0';
            setTimeout(() => overlay.style.display = 'none', 300);
        }
    }
}

function openProfileSection(section) {
    toggleProfile();
    const modal = document.getElementById('genericModal');
    const title = document.getElementById('genericModalTitle');
    const body = document.getElementById('genericModalBody');
    if (modal) {
        modal.classList.add('open');

        if (section === 'orders') {
            title.innerText = 'Siparişlerim';
            const orders = JSON.parse(localStorage.getItem('orders')) || [];
            if (orders.length === 0) {
                body.innerHTML = '<p style="text-align:center; padding:20px; color:#aaa;">Henüz siparişiniz yok.</p>';
            } else {
                let html = '<div style="display:flex; flex-direction:column; gap:15px;">';
                orders.reverse().forEach(order => {
                    html += `
                        <div style="background:#111; padding:15px; border-radius:10px; border:1px solid #333;">
                            <div style="display:flex; justify-content:space-between; color:var(--primary-cyan); margin-bottom:10px;">
                                <span>#${order.id}</span>
                                <span>${order.date}</span>
                            </div>
                            <div style="font-size:0.9rem; color:#eee;">${order.items}</div>
                            <div style="text-align:right; margin-top:10px; font-weight:bold;">${order.total}</div>
                        </div>
                    `;
                });
                html += '</div>';
                body.innerHTML = html;
            }

        } else if (section === 'favorites') {
            title.innerText = 'Favorilerim';
            if (wishlist.length === 0) {
                body.innerHTML = '<p style="text-align:center; padding:20px; color:#aaa;">Henüz favori ürününüz yok.</p>';
            } else {
                const favProducts = products.filter(p => wishlist.includes(p.id));
                let html = '<div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap:15px;">';
                favProducts.forEach(p => {
                    html += `
                        <div style="background:#111; border-radius:10px; overflow:hidden; cursor:pointer;" onclick="goToProduct(${p.id})">
                             <img src="${p.image}" style="width:100%; height:140px; object-fit:cover;">
                             <div style="padding:10px;">
                                <div style="font-size:0.9rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${p.name}</div>
                                <div style="color:var(--primary-cyan); font-size:0.85rem;">${p.price.toFixed(2)} TL</div>
                             </div>
                        </div>
                    `;
                });
                html += '</div>';
                body.innerHTML = html;
            }

        } else if (section === 'history') {
            title.innerText = 'Son Gezilenler';
            const historyIds = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
            if (historyIds.length === 0) {
                body.innerHTML = '<p style="text-align:center; padding:20px; color:#aaa;">Geçmiş yok.</p>';
            } else {
                const historyProducts = historyIds.map(id => products.find(p => p.id === id)).filter(p => p);
                let html = '<div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap:15px;">';
                historyProducts.forEach(p => {
                    html += `
                         <div style="background:#111; border-radius:10px; overflow:hidden; cursor:pointer;" onclick="goToProduct(${p.id})">
                              <img src="${p.image}" style="width:100%; height:140px; object-fit:cover;">
                              <div style="padding:10px;">
                                 <div style="font-size:0.9rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${p.name}</div>
                                 <div style="color:var(--primary-cyan); font-size:0.85rem;">${p.price.toFixed(2)} TL</div>
                              </div>
                         </div>
                     `;
                });
                html += '</div>';
                body.innerHTML = html;
            }

        } else {
            title.innerText = 'Detaylar';
            body.innerHTML = '<p>Yükleniyor...</p>';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateCart();
    const pageId = document.body.classList.contains('shop-body');
    if (pageId) {
        renderProducts();
        setupGenderListeners();
    }
    setupSearchSortListeners(); // Call the new function here

    // Fix for Fixed Background Cutoff due to Body Animation Transform
    setTimeout(() => {
        document.body.classList.remove('page-entry-anim');
        document.body.style.transform = 'none';
        document.body.style.animation = 'none';
    }, 1000);
});

// Go to Product (with History)
function goToProduct(id) {
    // Add to history
    let history = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
    // Remove if exists to re-add at top
    history = history.filter(hId => hId !== id);
    history.unshift(id);
    if (history.length > 10) history = history.slice(0, 10);
    localStorage.setItem('recentlyViewed', JSON.stringify(history));

    window.location.href = `product.html?id=${id}`;
}

// Global Listener for Search Input
function setupSearchSortListeners() {
    const searchInput = document.querySelector('.search-bar input');
    const searchResults = document.getElementById('searchResults');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            currentSearch = query;

            // If on shop page, filter grid
            if (window.location.pathname.includes('shop.html')) {
                renderProducts();
            }

            // Live Search Dropdown Logic
            if (searchResults) {
                if (query.length < 2) {
                    searchResults.classList.remove('active');
                    searchResults.innerHTML = '';
                    return;
                }

                const matches = products.filter(p => p.name.toLowerCase().includes(query)).slice(0, 5);

                if (matches.length > 0) {
                    searchResults.innerHTML = '';
                    matches.forEach(p => {
                        const item = document.createElement('div');
                        item.className = 'search-item';
                        item.onclick = () => goToProduct(p.id);
                        item.innerHTML = `
                            <img src="${p.image}" alt="${p.name}">
                            <div class="search-item-info">
                                <span class="search-item-name">${p.name}</span>
                                <span class="search-item-price">${p.price.toFixed(2)} TL</span>
                            </div>
                        `;
                        searchResults.appendChild(item);
                    });
                    searchResults.classList.add('active');
                } else {
                    searchResults.classList.remove('active');
                }
            }
        });

        // Hide dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (searchResults && !searchInput.contains(e.target) && !searchResults.contains(e.target)) {
                searchResults.classList.remove('active');
            }
        });
    }
}
// --- PRELOADER REMOVAL & INIT NEW FEATURES ---
window.addEventListener('load', () => {
    // Preloader
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.remove();
            }, 500);
        }, 1500);
    }

    // Init Features
    initTilt();
    initSpinWheel();
    initAuth();
});

// --- 8. TILT EFFECT LOGIC (RESTORED & FIXED) ---
function initTilt() {
    if (window.innerWidth <= 768) return; // Skip tilt on mobile
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        const img = card.querySelector('img'); // Target the image

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Limit rotation to +/- 10 deg (Subtle)
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;

            // Rotate Card
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

            // Counter-Rotate Image to keep it Flat + Pop out
            if (img) {
                // Inverse rotation cancels parent rotation
                img.style.transform = `translateZ(50px) rotateX(${-rotateX}deg) rotateY(${-rotateY}deg) scale(1.1)`;
                img.style.transition = 'none'; // Instant follow
            }
        });

        card.addEventListener('mouseleave', () => {
            // Reset Card
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;

            // Reset Image
            if (img) {
                img.style.transform = `translateZ(0) rotateX(0) rotateY(0) scale(1)`;
                img.style.transition = 'transform 0.5s ease'; // Smooth reset
            }
        });
    });
}

// --- 9. SPIN WHEEL LOGIC ---
// --- 9. SPIN WHEEL LOGIC (IMPROVED with TEXT & NOTIFICATION) ---
const wheelSegments = [
    { text: "%10 İNDİRİM", color: "#ff2e63", type: "discount", value: "NEON10" },     // 0-60
    { text: "KARGO BEDAVA", color: "#00e5ff", type: "free", value: "KARGOYOK" },      // 60-120
    { text: "%20 İNDİRİM", color: "#2ecc71", type: "discount", value: "NEON20" },     // 120-180
    { text: "PAS", color: "#ffc107", type: "miss", value: null },                    // 180-240
    { text: "SÜRPRİZ", color: "#9b59b6", type: "surprise", value: "SURPRIZ" },        // 240-300
    { text: "%5 İNDİRİM", color: "#ffffff", type: "discount", value: "NEON5" }        // 300-360
];

function initSpinWheel() {
    // Inject HTML
    const wheelHTML = `
        <div id="spinTrigger">
            <i class="fas fa-gift"></i>
        </div>
        <div id="spinModal">
            <div class="close-wheel" onclick="toggleSpinModal(false)"><i class="fas fa-times"></i></div>
            <div class="wheel-text">ŞANSINI DENE & KAZAN!</div>
            <div class="wheel-container">
                <div class="spin-arrow"></div>
                <div class="the-wheel" id="theWheel">
                    <!-- Segments injected by JS -->
                </div>
                <div class="spin-center-btn" onclick="spinTheWheel()">ÇEVİR</div>
            </div>
            <div class="win-msg" id="winMsg"></div>
            <div class="win-prize-display" id="prizeDisplay"></div>
        </div>
        
        <!-- Custom Notification Container -->
        <div id="customNotification" class="custom-notification">
            <i class="fas fa-exclamation-circle"></i>
            <div class="custom-notification-content">
                <div style="font-weight:bold; margin-bottom:2px;">Hakkınız Doldu</div>
                <div style="font-size:0.8rem;">Her ödemede bir çark döndürme kazanırsınız.</div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', wheelHTML);

    const wheel = document.getElementById('theWheel');

    // Create Segments with Text
    wheelSegments.forEach((seg, index) => {
        const segment = document.createElement('div');
        segment.className = 'wheel-label';
        // Rotate to the center of the segment (30, 90, 150...)
        const rotation = (index * 60) + 30;
        segment.style.transform = `rotate(${rotation}deg)`;

        const text = document.createElement('div');
        text.className = 'label-text';
        text.innerText = seg.text;
        // Adjust color based on background luminance (manual fix)
        if (index === 5) text.style.color = '#000'; // White background
        if (index === 3) text.style.color = '#000'; // Yellow background

        segment.appendChild(text);
        wheel.appendChild(segment);
    });

    
    
    // Close modal when clicking outside
    const modal = document.getElementById('spinModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
             if (e.target.id === 'spinModal') toggleSpinModal(false);
        });
    }
    // Event Listener for Trigger
    const trigger = document.getElementById('spinTrigger');
    if (trigger) {
        trigger.addEventListener('click', () => toggleSpinModal(true));
    }

    // Init Spins available (Default to 1 for demo if not set)
    if (localStorage.getItem('spinRights') === null) {
        localStorage.setItem('spinRights', '1');
    }
}

function toggleSpinModal(show) {
    const modal = document.getElementById('spinModal');
    if (show) {
        modal.classList.add('open');
        modal.style.display = 'flex'; // fallback
    } else {
        modal.classList.remove('open');
        modal.style.display = 'none';

        // Reset wheel visual if we want to allow re-spin visual nicely
        // But we keep the last rotation to show result
    }
}

let isSpinning = false;

function spinTheWheel() {
    if (isSpinning) return;

    let rights = parseInt(localStorage.getItem('spinRights') || '0');

    // Check rights
    if (rights <= 0) {
        showCustomWheelNotification();
        return;
    }

    // Decrement Rights
    rights--;
    localStorage.setItem('spinRights', rights);

    const wheel = document.getElementById('theWheel');
    const msg = document.getElementById('winMsg');
    const prizeDisplay = document.getElementById('prizeDisplay');

    msg.innerText = "";
    prizeDisplay.innerText = "";

    isSpinning = true;

    // Calculate Random Landing
    // 5 to 10 full spins (1800 - 3600 deg) + random segment
    const spins = 10;
    const randomOffset = Math.floor(Math.random() * 360);
    
    if (typeof window.wheelCurrentRotation === 'undefined') window.wheelCurrentRotation = 0;
    
    const additionalDeg = (spins * 360) + randomOffset;
    window.wheelCurrentRotation += additionalDeg;
    
    const totalDeg = window.wheelCurrentRotation;

    // Current rotation (to add to it for smooth continuous spin if needed, 
    // but here we just set a new transform which restarts transition from current computed style?)
    // To be safe and smooth, we should ideally add to current rotation.
    // CSS transition handles "from current to new".

    wheel.style.transform = `rotate(${totalDeg}deg)`;

    // Calculate Winner
    // The pointer is at TOP (0 deg).
    // Wheel rotates clockwise.
    // If we rotate X deg, the segment at TOP is (360 - X % 360) % 360.
    const finalAngle = (360 - (totalDeg % 360)) % 360;
    const winningIndex = Math.floor(finalAngle / 60);
    const winner = wheelSegments[winningIndex];

    setTimeout(() => {
        isSpinning = false;

        // Formatted Text
        let prizeText = "";
        if (winner.type === 'miss') {
            prizeText = "Tüh! Bu sefer boş, bir dahakine bol şans!";
        } else {
            prizeText = `Tebrikler! ${winner.text} Kazandın.`;
        }

        if (winner.value) {
            prizeText += `\nKupon Kodu: ${winner.value}`;
        }

        // Show result below wheel
        prizeDisplay.innerText = prizeText;

        if (winner.type !== 'miss') {
            startConfetti();
        }

    }, 5000); // 5s matches CSS transition
}

function showCustomWheelNotification() {
    const notif = document.getElementById('customNotification');
    if (!notif) return;

    notif.classList.add('show');

    // Play subtle sound? (Optional, not requested but nice)

    setTimeout(() => {
        notif.classList.remove('show');
    }, 4000);
}

// --- 10. AUTHENTICATION SYSTEM ---

let currentUser = null;

function initAuth() {
    // Inject Auth Modal HTML
    if (!document.getElementById('authModal')) {
        const authHTML = `
        <div id="authModal">
            <div class="auth-container">
                <div class="auth-close" onclick="toggleAuthModal(false)"><i class="fas fa-times"></i></div>
                
                <div class="auth-tabs">
                    <div class="auth-tab active" onclick="switchAuthTab('login')">GİRİŞ YAP</div>
                    <div class="auth-tab" onclick="switchAuthTab('register')">KAYIT OL</div>
                </div>

                <!-- Login Form -->
                <div class="auth-form active" id="loginForm">
                    <div class="auth-input-group">
                        <input type="text" class="auth-input" placeholder="E-Posta, Telefon veya Kullanıcı Adı" id="loginInput">
                        <i class="fas fa-envelope"></i>
                    </div>
                    <div class="auth-input-group">
                        <input type="password" class="auth-input" placeholder="Şifre" id="loginPass">
                        <i class="fas fa-lock"></i>
                    </div>
                    <div class="error-msg" id="loginError"></div>
                    <button class="auth-btn" onclick="handleLogin()">GİRİŞ YAP</button>
                    <div class="auth-footer">
                        Hesabın yok mu? <span onclick="switchAuthTab('register')">Hemen Kayıt Ol</span>
                    </div>
                </div>

                <!-- Register Form -->
                <div class="auth-form" id="registerForm">
                    <div class="auth-input-group">
                        <input type="text" class="auth-input" placeholder="Ad Soyad" id="regName">
                        <i class="fas fa-user"></i>
                    </div>
                    <div class="auth-input-group">
                        <input type="email" class="auth-input" placeholder="E-Posta Adresi" id="regEmail">
                        <i class="fas fa-envelope"></i>
                    </div>
                    <div class="auth-input-group">
                        <input type="password" class="auth-input" placeholder="Şifre" id="regPass">
                        <i class="fas fa-lock"></i>
                    </div>
                    <div class="error-msg" id="regError"></div>
                    <button class="auth-btn" onclick="handleRegister()">KAYIT OL</button>
                    <div class="auth-footer">
                        Zaten üye misin? <span onclick="switchAuthTab('login')">Giriş Yap</span>
                    </div>
                </div>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', authHTML);
    }
    checkAuth();
}

function checkAuth() {
    const userStr = localStorage.getItem('currentUser');
    if (userStr) {
        currentUser = JSON.parse(userStr);
        updateProfileUI(true);
    } else {
        updateProfileUI(false);
    }
}

function updateProfileUI(isLoggedIn) {
    const sidebar = document.getElementById('profileSidebar');
    if (sidebar) {
        // Update Sidebar Content
        if (isLoggedIn) {
            sidebar.innerHTML = `
                <div class="cart-header">
                    <h3>Hesabım</h3>
                    <div class="close-cart" onclick="toggleProfile()"><i class="fas fa-times"></i></div>
                </div>
                <div style="padding: 20px; text-align: center;">
                    <div style="width: 80px; height: 80px; background: #222; border-radius: 50%; margin: 0 auto 15px; display: flex; align-items: center; justify-content: center; font-size: 2rem; color: var(--primary-cyan); border: 2px solid var(--primary-cyan);">
                        ${currentUser.name.charAt(0).toUpperCase()}
                    </div>
                    <h2 style="color: #fff; margin-bottom: 5px;">${currentUser.name}</h2>
                    <p style="color: #888; font-size: 0.9rem;">${currentUser.email}</p>
                    
                    <div style="margin-top: 30px; display: flex; flex-direction: column; gap: 10px;">
                        <button class="checkout-btn" onclick="openProfileSection('orders')"><i class="fas fa-box"></i> Siparişlerim</button>
                        <button class="checkout-btn" onclick="openProfileSection('favorites')"><i class="fas fa-heart"></i> Favorilerim</button>
                        <button class="checkout-btn" style="background: #333; color: #fff;" onclick="handleLogout()"><i class="fas fa-sign-out-alt"></i> Çıkış Yap</button>
                    </div>
                </div>
            `;
        } else {
            // Should not happen if we use Modal logic, but if sidebar opened manually
            sidebar.innerHTML = `
                <div class="cart-header">
                     <h3>Hesabım</h3>
                     <div class="close-cart" onclick="toggleProfile()"><i class="fas fa-times"></i></div>
                </div>
                 <div style="padding: 20px; text-align: center; margin-top: 50px;">
                    <i class="fas fa-user-circle" style="font-size: 4rem; color: #333; margin-bottom: 20px;"></i>
                    <p style="color: #888; margin-bottom: 20px;">Hesabına giriş yap veya kayıt ol.</p>
                    <button class="checkout-btn" onclick="toggleAuthModal(true); toggleProfile();">Giriş Yap / Kayıt Ol</button>
                 </div>
            `;
        }
    }
}

// OVERRIDE toggleProfile
function toggleProfile() {
    if (!currentUser) {
        window.location.href = 'login.html';
    } else {
        // Redirect to new Profile Page
        window.location.href = 'profile.html';
    }
}

function toggleAuthModal(show) {
    const modal = document.getElementById('authModal');
    if (show) {
        modal.classList.add('open');
    } else {
        modal.classList.remove('open');
    }
}

function switchAuthTab(tab) {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));

    if (tab === 'login') {
        document.querySelectorAll('.auth-tab')[0].classList.add('active');
        document.getElementById('loginForm').classList.add('active');
    } else {
        document.querySelectorAll('.auth-tab')[1].classList.add('active');
        document.getElementById('registerForm').classList.add('active');
    }
}

function handleRegister() {
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const pass = document.getElementById('regPass').value;
    const err = document.getElementById('regError');

    // Retrieve fields - make sure they exist
    const usernameEl = document.getElementById('regUsername');
    const phoneEl = document.getElementById('regPhone');
    const birthEl = document.getElementById('regBirth');
    const inviteEl = document.getElementById('regInvite');

    let username = usernameEl ? usernameEl.value.trim() : '';
    let phone = phoneEl ? phoneEl.value.trim() : '';
    let birth = birthEl ? birthEl.value : '';
    let invite = inviteEl ? inviteEl.value.trim() : '';

    // Clear error
    err.style.display = 'none';
    err.innerText = "";

    // 1. Basic Empty Check
    if (!name || !email || !pass || !username || !phone || !birth) {
        err.innerText = "Lütfen tüm zorunlu alanları doldurun.";
        err.style.display = 'block';
        return;
    }

    // 2. Uniqueness Check
    let users = JSON.parse(localStorage.getItem('users')) || [];

    // Check Email
    if (users.some(u => u.email === email)) {
        err.innerText = "Bu e-posta zaten kayıtlı.";
        err.style.display = 'block';
        return;
    }

    // Check Username (strip @ if user typed it)
    if (username.startsWith('@')) {
        username = username.substring(1);
    }

    // Check if clean username exists or if anyone has it as @username
    // stored usernames should be clean 'kemal'.
    const usernameExists = users.some(u => {
        let storedUser = u.username.startsWith('@') ? u.username.substring(1) : u.username;
        return storedUser.toLowerCase() === username.toLowerCase();
    });

    if (usernameExists) {
        err.innerText = "Bu kullanıcı adı (" + username + ") başkası tarafından alınmış.";
        err.style.display = 'block';
        return;
    }

    // 3. Username Format
    // Min 5 chars, no dot at end
    if (username.length < 5) {
        err.innerText = "Kullanıcı adı en az 5 karakter olmalıdır.";
        err.style.display = 'block';
        return;
    }
    if (username.endsWith('.')) {
        err.innerText = "Kullanıcı adı nokta (.) ile bitemez.";
        err.style.display = 'block';
        return;
    }

    // 4. Phone Validation
    // Max 11 digits, numeric only
    if (!/^\d+$/.test(phone)) {
        err.innerText = "Telefon numarası sadece rakamlardan oluşmalıdır.";
        err.style.display = 'block';
        return;
    }
    if (phone.length > 11) {
        err.innerText = "Telefon numarası en fazla 11 haneli olmalıdır.";
        err.style.display = 'block';
        return;
    }
    // Optional: Min length for phone? User said "max 11", assuming reasonable min like 10
    if (phone.length < 10) {
        err.innerText = "Telefon numarası en az 10 haneli olmalıdır.";
        err.style.display = 'block';
        return;
    }


    // 5. Password Validation
    // At least 5 chars, 1 letter, 1 number
    if (pass.length < 5) {
        err.innerText = "Şifre en az 5 karakter olmalıdır.";
        err.style.display = 'block';
        return;
    }
    if (!/[a-zA-Z]/.test(pass) || !/\d/.test(pass)) {
        err.innerText = "Şifre en az 1 harf ve 1 rakam içermelidir.";
        err.style.display = 'block';
        return;
    }

    // 6. Birth Date Validation
    // 1900 - 2026
    const birthYear = new Date(birth).getFullYear();
    if (isNaN(birthYear)) {
        err.innerText = "Geçersiz doğum tarihi.";
        err.style.display = 'block';
        return;
    }
    if (birthYear < 1900 || birthYear > 2026) {
        err.innerText = "Doğum yılı 1900 ile 2026 arasında olmalıdır.";
        err.style.display = 'block';
        return;
    }

    // Success - Create User
    // Store username cleanly (without @)
    const newUser = { name, username, email, phone, birth, invite, pass };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    // Auto Login
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    if (typeof checkAuth === 'function') checkAuth();

    if (document.getElementById('authModal')) {
        toggleAuthModal(false);
    } else {
        // Redirect to index
        window.location.href = 'index.html';
    }

    showGlobalToast("Aramıza Hoş Geldin " + name.split(' ')[0] + "!");
}

function handleLogin() {
    const inputVal = document.getElementById('loginInput').value.trim();
    const pass = document.getElementById('loginPass').value;
    const err = document.getElementById('loginError');

    // Reset Error
    err.style.display = 'none';
    err.innerText = '';

    if (!inputVal) {
        err.innerText = "Lütfen giriş bilgilerinizi yazın.";
        err.style.display = 'block';
        return;
    }
    if (!pass) {
        err.innerText = "Lütfen şifrenizi girin.";
        err.style.display = 'block';
        return;
    }

    // 1. Determine Type & Validate Format
    let type = 'username';
    if (/^\d+$/.test(inputVal)) {
        type = 'phone';
    } else if (inputVal.includes('@') && !inputVal.startsWith('@')) {
        type = 'email';
    }

    // Format Checks
    if (type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(inputVal)) {
            err.innerText = "Geçersiz E-Posta formatı.";
            err.style.display = 'block';
            return;
        }
    } else if (type === 'phone') {
        if (inputVal.length < 10 || inputVal.length > 11) {
            err.innerText = "Telefon numarası 10 veya 11 haneli olmalıdır.";
            err.style.display = 'block';
            return;
        }
    } else {
        // Username
        // Handle @ prefix
        let cleanName = inputVal.startsWith('@') ? inputVal.substring(1) : inputVal;
        if (cleanName.length < 5) {
            err.innerText = "Kullanıcı adı en az 5 karakter olmalıdır.";
            err.style.display = 'block';
            return;
        }
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];

    // 2. Check Existence
    // Normalize input for search
    const cleanInput = inputVal.startsWith('@') ? inputVal.substring(1) : inputVal;

    const foundUser = users.find(u =>
        u.email === inputVal ||
        u.phone === inputVal ||
        u.username.toLowerCase() === cleanInput.toLowerCase()
    );

    if (!foundUser) {
        err.innerText = "Böyle bir hesap bulunamadı.";
        err.style.display = 'block';
        return;
    }

    // 3. Password Check
    if (foundUser.pass !== pass) {
        err.innerText = "Şifre hatalı.";
        err.style.display = 'block';
        return;
    }

    // Success
    localStorage.setItem('currentUser', JSON.stringify(foundUser));
    if (typeof checkAuth === 'function') checkAuth();

    if (document.getElementById('authModal')) {
        toggleAuthModal(false);
    } else {
        // Redirect to index
        window.location.href = 'index.html';
    }

    showGlobalToast("Tekrar Hoş Geldin " + foundUser.name.split(' ')[0] + "!");
}

function handleLogout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    updateProfileUI(false);

    // Check if we are on profile page
    if (window.location.pathname.includes('profile.html')) {
        window.location.href = 'index.html';
    } else {
        if (document.getElementById('profileSidebar')) {
            const sidebar = document.getElementById('profileSidebar');
            sidebar.classList.remove('open');
            const overlay = document.getElementById('profileOverlay');
            if (overlay) overlay.style.display = 'none';
        }
        showGlobalToast("Çıkış Yapıldı.");
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const regName = document.getElementById('regName');
    const regUsername = document.getElementById('regUsername');
    const regEmail = document.getElementById('regEmail');
    const regPhone = document.getElementById('regPhone');
    const regPass = document.getElementById('regPass');
    const regBirth = document.getElementById('regBirth');

    // Helper: Valid/Invalid toggle
    const setValidation = (input, isValid) => {
        if (isValid) {
            input.classList.remove('invalid-field');
            input.classList.add('valid-field');
        } else {
            input.classList.remove('valid-field');
            if (input.value.length > 0) input.classList.add('invalid-field');
            else input.classList.remove('invalid-field');
        }
    };

    if (regName) regName.addEventListener('input', () => setValidation(regName, regName.value.trim().length > 0));

    if (regUsername) regUsername.addEventListener('input', () => {
        const val = regUsername.value.trim();
        const valid = val.length >= 5 && !val.endsWith('.');
        setValidation(regUsername, valid);
    });

    if (regEmail) regEmail.addEventListener('input', () => {
        const val = regEmail.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        setValidation(regEmail, emailRegex.test(val));
    });

    if (regPhone) regPhone.addEventListener('input', () => {
        const val = regPhone.value.trim();
        const valid = /^\d+$/.test(val) && val.length >= 10 && val.length <= 11;
        setValidation(regPhone, valid);
    });

    if (regPass) regPass.addEventListener('input', () => {
        const val = regPass.value;
        const valid = val.length >= 5 && /[a-zA-Z]/.test(val) && /\d/.test(val);
        setValidation(regPass, valid);
    });

    if (regBirth) {
        // Set dynamic max date to TODAY
        const today = new Date().toISOString().split('T')[0];
        regBirth.setAttribute('max', today);
        regBirth.setAttribute('min', '1900-01-01');

        regBirth.addEventListener('change', () => {
            const val = regBirth.value;
            if (!val) return;
            const year = new Date(val).getFullYear();
            // Validate: Must be >= 1900 and <= This Year
            const currentYear = new Date().getFullYear();
            const valid = year >= 1900 && year <= currentYear;
            setValidation(regBirth, valid);
        });
    }

    // --- PRELOADER LOGIC ---
    const introShown = sessionStorage.getItem('introShown');
    const preloaderBg = document.getElementById('preloaderBg');

    if (introShown) {
        // --- SHOW LOGO DRAWING PRELOADER (Refresh) ---
        // Hide old preloader immediately just in case
        const oldPreloader = document.getElementById('preloader');
        if (oldPreloader) oldPreloader.style.display = 'none';

        // Crate new preloader structure
        const refreshLoader = document.createElement('div');
        refreshLoader.id = 'refreshPreloader';
        refreshLoader.innerHTML = `
            <div class="logo-inner-glow"></div>
            <svg class="logo-svg" viewBox="0 0 100 100">
                <!-- Hanger Hook (Centered & Elegant) -->
                <path class="logo-path" d="M 50 22 L 50 12 A 6 6 0 1 0 38 12" style="fill:none; stroke-width:3; animation-delay: 0s" />
                
                <!-- T-Shirt Outline (Symmetric & Sharp) -->
                <path class="logo-path" d="M 30 28 L 12 40 L 22 50 L 25 50 L 25 85 L 75 85 L 75 50 L 78 50 L 88 40 L 70 28 L 50 35 L 30 28 Z" style="fill:none; stroke-width:3; animation-delay: 0.3s" />
                
                <!-- Inner Hanger / X Design -->
                <!-- Top Triangle (Hanger Body) -->
                <path class="logo-path" d="M 30 28 L 50 18 L 70 28" style="fill:none; stroke-width:3; animation-delay: 0.6s" />
            </svg>
        `;
        document.body.appendChild(refreshLoader);

        // Visibility Logic: Network Dependent + Minimal Visibility
        // We ensure at least 1 second (half loop) visibility so it doesn't flicker on fast connections.

        const minDisplayPromise = new Promise(resolve => setTimeout(resolve, 1000));

        function removeRefreshLoader() {
            // Check if already removing to avoid double calls
            if (refreshLoader.classList.contains('hidden')) return;

            refreshLoader.classList.add('hidden'); // Fade out CSS
            setTimeout(() => {
                if (refreshLoader.parentNode) refreshLoader.parentNode.removeChild(refreshLoader);
            }, 500);
        }

        // Check Network Status & Load
        function checkNetworkAndRemove() {
            if (navigator.onLine) {
                removeRefreshLoader();
            } else {
                // If offline, wait for connection
                window.addEventListener('online', () => {
                    removeRefreshLoader();
                });
            }
        }

        // Wait for both load AND min display time
        if (document.readyState === 'complete') {
            minDisplayPromise.then(checkNetworkAndRemove);
        } else {
            window.addEventListener('load', () => {
                minDisplayPromise.then(checkNetworkAndRemove);
            });
        }

        // Safety Fallback REMOVED as per request ("internet düzelene kadar")
        // No 10s timeout here.

    } else {
        // --- SHOW ORIGINAL INTRO PRELOADER (First Visit) ---
        if (preloaderBg && products && products.length > 0) {

            // Extra Celebrity Images (Murat Boz & Hadise Style)
            const celebImages = [
                'https://upload.wikimedia.org/wikipedia/commons/5/5a/Murat_Boz_%28cropped%29.jpg', // Murat Boz
                'https://upload.wikimedia.org/wikipedia/commons/e/e1/Hadise_2011.jpg',             // Hadise
                'https://upload.wikimedia.org/wikipedia/commons/8/87/Murat_Boz_on_stage.jpg',       // Murat Boz Stage
                'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Hadise_A%C3%A7%C4%B1khava.jpg/800px-Hadise_A%C3%A7%C4%B1khava.jpg' // Hadise Stage
            ];

            // Merge products images with celebs
            let allImages = products.map(p => p.image);
            allImages = [...allImages, ...celebImages, ...celebImages];

            // Shuffle
            const shuffled = allImages.sort(() => 0.5 - Math.random());
            const colCount = 5;

            for (let i = 0; i < colCount; i++) {
                const col = document.createElement('div');
                col.className = 'bg-col';
                if (i % 2 === 0) col.classList.add('col-anim-up');
                else col.classList.add('col-anim-down');

                for (let j = 0; j < 15; j++) {
                    const img = document.createElement('img');
                    img.src = shuffled[(j + i) % shuffled.length];
                    img.onerror = function () {
                        this.src = products[0].image;
                    };
                    col.appendChild(img);
                }
                preloaderBg.appendChild(col);
            }
        }

        // Hide Old Preloader Logic
        window.addEventListener('load', () => {
            hidePreloader();
        });
        setTimeout(() => {
            hidePreloader();
        }, 3000);
    }
});

function hidePreloader() {
    const preloader = document.getElementById('preloader');
    if (preloader && !preloader.classList.contains('loaded')) {
        preloader.classList.add('loaded');
        setTimeout(() => {
            preloader.style.display = 'none';
            // Set flag to prevent showing again
            sessionStorage.setItem('introShown', 'true');
        }, 800);
    }
}

// --- NEW: NEON MOUSE TRAIL EFFECT ---
function createNeonTrail(x, y) {
    const particle = document.createElement('div');
    particle.className = 'neon-particle';
    particle.style.position = 'fixed';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '9999';
    particle.style.borderRadius = '50%';
    document.body.appendChild(particle);

    // Random styling
    const size = Math.random() * 6 + 2;
    const colors = ['#00e5ff', '#ff2e63', '#00ff66', '#ffffff'];
    const color = colors[Math.floor(Math.random() * colors.length)];

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.background = color;
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.boxShadow = `0 0 ${size * 4}px ${color}, 0 0 ${size * 2}px ${color}`;

    // Animation
    const destinationX = (Math.random() - 0.5) * 60;
    const destinationY = (Math.random() - 0.5) * 60;

    const animation = particle.animate([
        {
            transform: 'translate(-50%, -50%) scale(1)',
            opacity: 0.8
        },
        {
            transform: `translate(calc(-50% + ${destinationX}px), calc(-50% + ${destinationY}px)) scale(0)`,
            opacity: 0
        }
    ], {
        duration: 800,
        easing: 'cubic-bezier(0, .9, .57, 1)',
        fill: 'forwards'
    });

    animation.onfinish = () => particle.remove();
}

// Throttle neon trail creation
let lastTime = 0;
document.addEventListener('mousemove', (e) => {
    if (window.innerWidth <= 768) return; // Skip on mobile
    const currentTime = Date.now();
    if (currentTime - lastTime > 25) { // Limit creation rate
        createNeonTrail(e.clientX, e.clientY);
        lastTime = currentTime;
    }
});

// --- NEW: MAGNETIC BUTTONS ---
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.cta-btn, .nav-icons .cart-icon, .back-arrow, .search-bar button, .cat-btn, .add-btn');

    buttons.forEach(btn => {
        // Remove old listeners just in case
        const newBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(newBtn, btn);

        newBtn.addEventListener('mousemove', (e) => {
            const rect = newBtn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Magnetic pull strength
            newBtn.style.transform = `translate(${x * 0.4}px, ${y * 0.4}px) scale(1.1)`;
            newBtn.style.transition = 'transform 0.1s ease-out';
        });

        newBtn.addEventListener('mouseleave', () => {
            newBtn.style.transform = 'translate(0, 0) scale(1)';
            newBtn.style.transition = 'transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });

        // Restore click functionality if needed (simplistic approach for demo)
        if (newBtn.classList.contains('cart-icon')) {
            newBtn.onclick = toggleCart;
        }
    });

    // Re-attach specific handlers that might be lost due to cloning (simplified for this context)
    // Actually, cloning might break existing specific logic like 'onclick' defined in attributes vs listeners.
    // Better approach: Don't clone, just add listener.
    // Reverting clone strategy for safety.
}

function initMagneticButtonsSafe() {
    const buttons = document.querySelectorAll('.cta-btn, .nav-icons .cart-icon, .back-arrow, .search-bar button, .cat-btn');
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.4}px, ${y * 0.4}px) scale(1.1)`;
            btn.style.transition = 'transform 0.1s ease-out';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0) scale(1)';
            btn.style.transition = 'transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });
    });
}



// --- NEW: MATRIX RAIN FOOTER ---
function initMatrixFooter() {
    if (window.innerWidth <= 768) return; // Skip on mobile
    const footer = document.querySelector('.site-footer');
    if (!footer) return;

    // Create Canvas
    const canvas = document.createElement('canvas');
    canvas.className = 'matrix-canvas-container';
    footer.appendChild(canvas);

    const ctx = canvas.getContext('2d');

    // Fit canvas to footer
    function resize() {
        canvas.width = footer.offsetWidth;
        canvas.height = footer.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Matrix settings
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%^&*';
    const fontSize = 14;
    const columns = Math.ceil(canvas.width / fontSize);
    const drops = Array(columns).fill(1).map(() => Math.floor(Math.random() * -50)); // Start above

    function draw() {
        // Semi-transparent black for trails
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#00ff66'; // Matrix Green
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            const x = i * fontSize;
            const y = drops[i] * fontSize;

            // Varying opacity for depth
            ctx.globalAlpha = Math.random() > 0.9 ? 1 : 0.6;
            ctx.fillText(text, x, y);

            // Reset drop randomly after it crosses height
            if (y > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
        requestAnimationFrame(draw);
    }
    draw();
}


// --- NEW: SEAMLESS PAGE TRANSITIONS ---
function initSeamlessTransitions() {
    // Add transition element
    let transitionOverlay = document.querySelector('.page-transition-overlay');
    if (!transitionOverlay) {
        transitionOverlay = document.createElement('div');
        transitionOverlay.className = 'page-transition-overlay';
        document.body.appendChild(transitionOverlay);
    }

    // Handle link clicks
    document.querySelectorAll('a').forEach(link => {
        // Ignore hash links or special links
        if (link.href.includes('#') || link.target === '_blank' || link.href.includes('javascript')) return;

        link.addEventListener('click', (e) => {
            const target = link.href;
            if (target === window.location.href) return;

            e.preventDefault();
            transitionOverlay.classList.add('active');

            setTimeout(() => {
                window.location.href = target;
            }, 500); // Matches CSS transition
        });
    });
}


// --- NEW: HOLOGRAPHIC QUICK VIEW (FIXED) ---
// Ensured listeners removed
// Call in DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    initMagneticButtonsSafe();
    // initTypewriter(); // Removed

    initMatrixFooter();
    initSeamlessTransitions();

    // Holographic view removed
});


// --- NEW: HOLOGRAPHIC QUICK VIEW (FIXED) ---
// Ensured listeners removed
// Call in DOMContentLoaded
// --- NEW: INTERACTIVE CONSTELLATION ---
function initConstellation() {
    if (window.innerWidth <= 768) return; // Skip on mobile
    const hero = document.querySelector('.hero');
    if (!hero) return;

    // Create canvas
    const canvas = document.createElement('canvas');
    canvas.id = 'constellationCanvas';
    // Insert as first child to be behind everything
    hero.insertBefore(canvas, hero.firstChild);

    const ctx = canvas.getContext('2d');
    let width, height;
    let points = [];
    const maxDist = 120; // Connect distance

    function resize() {
        width = hero.offsetWidth;
        height = hero.offsetHeight;
        canvas.width = width;
        canvas.height = height;
        createPoints();
    }

    function createPoints() {
        points = [];
        const numPoints = Math.floor(width * height / 15000); // Density
        for (let i = 0; i < numPoints; i++) {
            points.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1
            });
        }
    }

    // Mouse interaction
    let mouse = { x: -1000, y: -1000 };
    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });
    hero.addEventListener('mouseleave', () => {
        mouse.x = -1000;
        mouse.y = -1000;
    });

    function animate() {
        ctx.clearRect(0, 0, width, height);

        // Update & Draw points
        ctx.fillStyle = '#fff';
        points.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            // Bounce
            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            // Mouse Repulsion / Attraction (Optional: let's do simple connection)
            // Let's make points slowly move away from mouse to create a hole or toward?
            // "Interactive Constellation" usually implies connection to mouse
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 200) {
                // Slight move away
                p.x -= dx * 0.01;
                p.y -= dy * 0.01;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        });

        // Draw lines
        ctx.lineWidth = 0.5;
        // Optimization: Nested loop
        for (let i = 0; i < points.length; i++) {
            for (let j = i + 1; j < points.length; j++) {
                const p1 = points[i];
                const p2 = points[j];
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const d = Math.sqrt(dx * dx + dy * dy);

                if (d < maxDist) {
                    ctx.strokeStyle = `rgba(0, 229, 255, ${1 - d / maxDist})`;
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            }

            // Connect to mouse
            const dx = points[i].x - mouse.x;
            const dy = points[i].y - mouse.y;
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d < 200) {
                ctx.strokeStyle = `rgba(255, 46, 99, ${1 - d / 200})`; // Pink for mouse
                ctx.beginPath();
                ctx.moveTo(points[i].x, points[i].y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }
        }

        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    resize();
    animate();
}


// Call in DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    initMagneticButtonsSafe();
    // initTypewriter(); // Removed

    initMatrixFooter();
    initSeamlessTransitions();

    // Holographic view removed

    initConstellation();
    // initTextScramble removed
});
// --- CONFETTI ANIMATION ---
function startConfetti() {
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
        createConfettiPiece(0, 0.5);
        createConfettiPiece(1, 0.5);

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

function createConfettiPiece(x, y) {
    const count = 5;
    const colors = ['#ff2e63', '#00e5ff', '#2ecc71', '#ffc107', '#ffffff'];

    // SIMPLE PARTICLE
    const conf = document.createElement('div');
    conf.style.position = 'fixed';
    conf.style.left = Math.random() * 100 + 'vw';
    conf.style.top = '-10px';
    conf.style.width = Math.random() * 10 + 'px';
    conf.style.height = Math.random() * 10 + 'px';
    conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    conf.style.transform = `rotate(${Math.random() * 360}deg)`;
    conf.style.zIndex = '10005';
    conf.style.pointerEvents = 'none';

    document.body.appendChild(conf);

    const anim = conf.animate([
        { transform: 'translate(0, 0) rotate(0)', opacity: 1 },
        { transform: `translate(${Math.random() * 100 - 50}px, 100vh) rotate(${Math.random() * 720}deg)`, opacity: 0 }
    ], {
        duration: Math.random() * 2000 + 1000,
        easing: 'linear'
    });

    anim.onfinish = () => conf.remove();
}


// --- SCROLL TO TOP BUTTON ---
(function() {
    const btn = document.createElement('button');
    btn.id = 'scrollTopBtn';
    btn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    btn.setAttribute('aria-label', 'Yukarı çık');
    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
})();

// --- PULL TO REFRESH (Mobile Only) ---
(function() {
    if (window.innerWidth > 768) return;

    let startY = 0;
    let pulling = false;
    
    // Create pull indicator
    const indicator = document.createElement('div');
    indicator.id = 'pullRefreshIndicator';
    indicator.innerHTML = '<i class="fas fa-sync-alt"></i> <span>Yenilemek için aşağı çekin</span>';
    document.body.prepend(indicator);

    document.addEventListener('touchstart', (e) => {
        if (window.scrollY === 0) {
            startY = e.touches[0].clientY;
            pulling = true;
        }
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
        if (!pulling) return;
        const currentY = e.touches[0].clientY;
        const diff = currentY - startY;
        
        if (diff > 0 && diff < 150 && window.scrollY === 0) {
            indicator.style.transform = `translateX(-50%) translateY(${Math.min(diff - 30, 60)}px)`;
            indicator.style.opacity = Math.min(diff / 80, 1);
            
            if (diff > 80) {
                indicator.querySelector('span').textContent = 'Bırakın ve yenileyin';
                indicator.classList.add('ready');
            } else {
                indicator.querySelector('span').textContent = 'Yenilemek için aşağı çekin';
                indicator.classList.remove('ready');
            }
        }
    }, { passive: true });

    document.addEventListener('touchend', () => {
        if (!pulling) return;
        pulling = false;
        
        if (indicator.classList.contains('ready')) {
            indicator.querySelector('span').textContent = 'Yenileniyor...';
            indicator.querySelector('i').style.animation = 'spin 0.6s linear infinite';
            setTimeout(() => {
                location.reload();
            }, 600);
        } else {
            indicator.style.transform = 'translateX(-50%) translateY(-60px)';
            indicator.style.opacity = '0';
        }
    });
})();
