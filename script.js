/**
 * DESTAN FİNANSAL CASE - JAVASCRIPT
 * Bu dosya sayfanın tüm interaktif özelliklerini içerir
 */

// ========================================
// DOM ELEMENTS - DOM ELEMENTLERİ
// ========================================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');
const contactForm = document.getElementById('contactForm');

// Auth elements - Kimlik doğrulama elementleri
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const loginModal = document.getElementById('loginModal');
const registerModal = document.getElementById('registerModal');
const modalOverlay = document.getElementById('modalOverlay');
const closeLoginModal = document.getElementById('closeLoginModal');
const closeRegisterModal = document.getElementById('closeRegisterModal');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

// User management elements - Kullanıcı yönetimi elementleri
const userMenu = document.getElementById('userMenu');
const userName = document.getElementById('userName');
const logoutBtn = document.getElementById('logoutBtn');

// Product elements - Ürün elementleri
const productCards = document.querySelectorAll('.product-card');
const filterBtns = document.querySelectorAll('.filter-btn');
const selectProductBtns = document.querySelectorAll('.select-product');

// Dashboard elements - Dashboard elementleri
const totalAssets = document.getElementById('totalAssets');
const dailyGain = document.getElementById('dailyGain');
const totalGain = document.getElementById('totalGain');
const transactionsList = document.getElementById('transactionsList');
const goalsList = document.getElementById('goalsList');

// Quick action buttons - Hızlı işlem butonları
const addFundsBtn = document.getElementById('addFundsBtn');
const withdrawBtn = document.getElementById('withdrawBtn');
const transferBtn = document.getElementById('transferBtn');
const investBtn = document.getElementById('investBtn');

// ========================================
// USER MANAGEMENT - KULLANICI YÖNETİMİ
// ========================================

/**
 * Kullanıcı giriş durumunu kontrol eder
 */
let isLoggedIn = false;
let currentUser = null;

/**
 * Kullanıcı giriş yaptığında UI'ı günceller
 * @param {Object} user - Giriş yapan kullanıcı bilgileri
 */
function handleUserLogin(user) {
    console.log('[User] User logged in:', user);
    isLoggedIn = true;
    currentUser = user;
    
    // Auth butonlarını gizle
    document.querySelector('.auth-buttons').style.display = 'none';
    
    // User menüsünü göster
    userMenu.style.display = 'flex';
    
    // Kullanıcı adını güncelle
    userName.textContent = user.name || 'Kullanıcı';
    
    // Dashboard verilerini yükle
    loadDashboardData();
    
    // Başarı mesajı göster
    alert(`Hoş geldiniz, ${user.name}! Dashboard'a yönlendiriliyorsunuz.`);
    
    // Dashboard'a scroll yap
    document.querySelector('#dashboard').scrollIntoView({ behavior: 'smooth' });
}

/**
 * Kullanıcı çıkış yaptığında UI'ı günceller
 */
function handleUserLogout() {
    console.log('[User] User logged out');
    isLoggedIn = false;
    currentUser = null;
    
    // Auth butonlarını göster
    document.querySelector('.auth-buttons').style.display = 'flex';
    
    // User menüsünü gizle
    userMenu.style.display = 'none';
    
    // Dashboard verilerini sıfırla
    resetDashboardData();
    
    // Ana sayfaya yönlendir
    document.querySelector('#home').scrollIntoView({ behavior: 'smooth' });
}

/**
 * Dashboard verilerini yükler
 */
function loadDashboardData() {
    console.log('[Dashboard] Loading dashboard data');
    
    // Simüle edilmiş veriler
    const mockData = {
        totalAssets: 25000,
        dailyGain: 150,
        totalGain: 2500
    };
    
    // UI'ı güncelle
    totalAssets.textContent = `₺${mockData.totalAssets.toLocaleString()}`;
    dailyGain.textContent = `+₺${mockData.dailyGain.toLocaleString()}`;
    totalGain.textContent = `+₺${mockData.totalGain.toLocaleString()}`;
    
    // Portfolio chart'ı güncelle (basit canvas çizimi)
    updatePortfolioChart();
}

/**
 * Dashboard verilerini sıfırlar
 */
function resetDashboardData() {
    totalAssets.textContent = '₺0';
    dailyGain.textContent = '₺0';
    totalGain.textContent = '₺0';
}

/**
 * Portfolio chart'ını günceller
 */
function updatePortfolioChart() {
    const canvas = document.getElementById('portfolioChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    // Canvas'ı temizle
    ctx.clearRect(0, 0, width, height);
    
    // Basit çizgi grafik
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    // Simüle edilmiş veri noktaları
    const points = [
        { x: 0, y: height * 0.8 },
        { x: width * 0.2, y: height * 0.7 },
        { x: width * 0.4, y: height * 0.6 },
        { x: width * 0.6, y: height * 0.5 },
        { x: width * 0.8, y: height * 0.4 },
        { x: width, y: height * 0.3 }
    ];
    
    points.forEach((point, index) => {
        if (index === 0) {
            ctx.moveTo(point.x, point.y);
        } else {
            ctx.lineTo(point.x, point.y);
        }
    });
    
    ctx.stroke();
}

// ========================================
// PRODUCT MANAGEMENT - ÜRÜN YÖNETİMİ
// ========================================

/**
 * Ürün filtreleme işlemini yönetir
 */
function initializeProductFilters() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            console.log('[Products] Filtering by:', filter);
            
            // Aktif filter butonunu güncelle
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Ürünleri filtrele
            filterProducts(filter);
        });
    });
}

/**
 * Ürünleri kategoriye göre filtreler
 * @param {string} category - Filtrelenecek kategori
 */
function filterProducts(category) {
    productCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease-out';
        } else {
            card.style.display = 'none';
        }
    });
}

/**
 * Ürün seçimi işlemini yönetir
 */
function initializeProductSelection() {
    selectProductBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.getAttribute('data-product');
            const productName = this.closest('.product-card').querySelector('h3').textContent;
            
            console.log('[Products] Product selected:', { productId, productName });
            
            if (!isLoggedIn) {
                alert('Ürün seçmek için giriş yapmanız gerekiyor.');
                openModal(loginModal);
                return;
            }
            
            // Ürün seçim işlemi
            handleProductSelection(productId, productName);
        });
    });
}

/**
 * Ürün seçim işlemini gerçekleştirir
 * @param {string} productId - Seçilen ürün ID'si
 * @param {string} productName - Seçilen ürün adı
 */
function handleProductSelection(productId, productName) {
    console.log('[Products] Processing product selection:', productId);
    
    // Simüle edilmiş ürün seçim işlemi
    const confirmation = confirm(`${productName} ürününü seçmek istediğinizden emin misiniz?`);
    
    if (confirmation) {
        // Başarı mesajı
        alert(`${productName} başarıyla seçildi! Dashboard'da detayları görebilirsiniz.`);
        
        // Dashboard'a yönlendir
        document.querySelector('#dashboard').scrollIntoView({ behavior: 'smooth' });
        
        // Dashboard verilerini güncelle
        updateDashboardAfterProductSelection(productId, productName);
    }
}

/**
 * Ürün seçimi sonrası dashboard'ı günceller
 * @param {string} productId - Seçilen ürün ID'si
 * @param {string} productName - Seçilen ürün adı
 */
function updateDashboardAfterProductSelection(productId, productName) {
    // Yeni işlem ekle
    const newTransaction = {
        icon: '📈',
        title: `${productName} Seçimi`,
        date: 'Şimdi',
        amount: '+₺0',
        type: 'selection'
    };
    
    addTransactionToList(newTransaction);
    
    // Dashboard verilerini güncelle
    loadDashboardData();
}

/**
 * İşlem listesine yeni işlem ekler
 * @param {Object} transaction - Eklenecek işlem
 */
function addTransactionToList(transaction) {
    const transactionHTML = `
        <div class="transaction-item">
            <div class="transaction-icon">${transaction.icon}</div>
            <div class="transaction-details">
                <span class="transaction-title">${transaction.title}</span>
                <span class="transaction-date">${transaction.date}</span>
            </div>
            <span class="transaction-amount ${transaction.amount.startsWith('+') ? 'positive' : 'negative'}">${transaction.amount}</span>
        </div>
    `;
    
    // Yeni işlemi listenin başına ekle
    transactionsList.insertAdjacentHTML('afterbegin', transactionHTML);
}

// ========================================
// QUICK ACTIONS - HIZLI İŞLEMLER
// ========================================

/**
 * Hızlı işlem butonlarını başlatır
 */
function initializeQuickActions() {
    // Para ekleme
    addFundsBtn.addEventListener('click', function() {
        if (!isLoggedIn) {
            alert('Bu işlem için giriş yapmanız gerekiyor.');
            return;
        }
        handleAddFunds();
    });
    
    // Para çekme
    withdrawBtn.addEventListener('click', function() {
        if (!isLoggedIn) {
            alert('Bu işlem için giriş yapmanız gerekiyor.');
            return;
        }
        handleWithdraw();
    });
    
    // Transfer
    transferBtn.addEventListener('click', function() {
        if (!isLoggedIn) {
            alert('Bu işlem için giriş yapmanız gerekiyor.');
            return;
        }
        handleTransfer();
    });
    
    // Yatırım yapma
    investBtn.addEventListener('click', function() {
        if (!isLoggedIn) {
            alert('Bu işlem için giriş yapmanız gerekiyor.');
            return;
        }
        handleInvestment();
    });
}

/**
 * Para ekleme işlemini yönetir
 */
function handleAddFunds() {
    const amount = prompt('Eklemek istediğiniz miktarı girin (₺):');
    if (amount && !isNaN(amount)) {
        const numAmount = parseFloat(amount);
        console.log('[QuickActions] Adding funds:', numAmount);
        
        // Dashboard'ı güncelle
        const currentAssets = parseFloat(totalAssets.textContent.replace(/[₺,]/g, ''));
        totalAssets.textContent = `₺${(currentAssets + numAmount).toLocaleString()}`;
        
        // İşlem listesine ekle
        addTransactionToList({
            icon: '💰',
            title: 'Para Ekleme',
            date: 'Şimdi',
            amount: `+₺${numAmount.toLocaleString()}`,
            type: 'add'
        });
        
        alert(`₺${numAmount.toLocaleString()} başarıyla eklendi!`);
    }
}

/**
 * Para çekme işlemini yönetir
 */
function handleWithdraw() {
    const amount = prompt('Çekmek istediğiniz miktarı girin (₺):');
    if (amount && !isNaN(amount)) {
        const numAmount = parseFloat(amount);
        console.log('[QuickActions] Withdrawing funds:', numAmount);
        
        const currentAssets = parseFloat(totalAssets.textContent.replace(/[₺,]/g, ''));
        if (numAmount > currentAssets) {
            alert('Yetersiz bakiye!');
            return;
        }
        
        // Dashboard'ı güncelle
        totalAssets.textContent = `₺${(currentAssets - numAmount).toLocaleString()}`;
        
        // İşlem listesine ekle
        addTransactionToList({
            icon: '💸',
            title: 'Para Çekme',
            date: 'Şimdi',
            amount: `-₺${numAmount.toLocaleString()}`,
            type: 'withdraw'
        });
        
        alert(`₺${numAmount.toLocaleString()} başarıyla çekildi!`);
    }
}

/**
 * Transfer işlemini yönetir
 */
function handleTransfer() {
    const amount = prompt('Transfer miktarını girin (₺):');
    if (amount && !isNaN(amount)) {
        const numAmount = parseFloat(amount);
        console.log('[QuickActions] Transfer amount:', numAmount);
        
        const currentAssets = parseFloat(totalAssets.textContent.replace(/[₺,]/g, ''));
        if (numAmount > currentAssets) {
            alert('Yetersiz bakiye!');
            return;
        }
        
        // Dashboard'ı güncelle
        totalAssets.textContent = `₺${(currentAssets - numAmount).toLocaleString()}`;
        
        // İşlem listesine ekle
        addTransactionToList({
            icon: '🔄',
            title: 'Transfer',
            date: 'Şimdi',
            amount: `-₺${numAmount.toLocaleString()}`,
            type: 'transfer'
        });
        
        alert(`₺${numAmount.toLocaleString()} transfer işlemi başarılı!`);
    }
}

/**
 * Yatırım işlemini yönetir
 */
function handleInvestment() {
    const amount = prompt('Yatırım miktarını girin (₺):');
    if (amount && !isNaN(amount)) {
        const numAmount = parseFloat(amount);
        console.log('[QuickActions] Investment amount:', numAmount);
        
        const currentAssets = parseFloat(totalAssets.textContent.replace(/[₺,]/g, ''));
        if (numAmount > currentAssets) {
            alert('Yetersiz bakiye!');
            return;
        }
        
        // Dashboard'ı güncelle
        totalAssets.textContent = `₺${(currentAssets - numAmount).toLocaleString()}`;
        
        // İşlem listesine ekle
        addTransactionToList({
            icon: '📊',
            title: 'Yatırım',
            date: 'Şimdi',
            amount: `-₺${numAmount.toLocaleString()}`,
            type: 'investment'
        });
        
        alert(`₺${numAmount.toLocaleString()} yatırım işlemi başarılı!`);
    }
}

// ========================================
// MODAL MANAGEMENT - MODAL YÖNETİMİ
// ========================================

/**
 * Modal'ı açar ve overlay'i aktif hale getirir
 * @param {HTMLElement} modal - Açılacak modal elementi
 */
function openModal(modal) {
    console.log('[Modal] Opening modal:', modal.id);
    modalOverlay.classList.add('active');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Sayfa kaydırmayı engelle
}

/**
 * Modal'ı kapatır ve overlay'i deaktif hale getirir
 * @param {HTMLElement} modal - Kapatılacak modal elementi
 */
function closeModal(modal) {
    console.log('[Modal] Closing modal:', modal.id);
    modalOverlay.classList.remove('active');
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Sayfa kaydırmayı geri aç
}

/**
 * Tüm modalları kapatır
 */
function closeAllModals() {
    closeModal(loginModal);
    closeModal(registerModal);
}

// ========================================
// AUTH MODAL EVENT LISTENERS - KİMLİK DOĞRULAMA MODAL OLAY DİNLEYİCİLERİ
// ========================================

/**
 * Giriş modalını açar
 */
loginBtn.addEventListener('click', function() {
    console.log('[Auth] Login button clicked');
    openModal(loginModal);
});

/**
 * Kayıt modalını açar
 */
registerBtn.addEventListener('click', function() {
    console.log('[Auth] Register button clicked');
    openModal(registerModal);
});

/**
 * Giriş modalını kapatır
 */
closeLoginModal.addEventListener('click', function() {
    console.log('[Auth] Close login modal clicked');
    closeModal(loginModal);
});

/**
 * Kayıt modalını kapatır
 */
closeRegisterModal.addEventListener('click', function() {
    console.log('[Auth] Close register modal clicked');
    closeModal(registerModal);
});

/**
 * Overlay'e tıklandığında tüm modalları kapatır
 */
modalOverlay.addEventListener('click', function() {
    console.log('[Modal] Overlay clicked, closing all modals');
    closeAllModals();
});

/**
 * ESC tuşuna basıldığında modalları kapatır
 */
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        console.log('[Modal] ESC key pressed, closing all modals');
        closeAllModals();
    }
});

// ========================================
// AUTH FORM FUNCTIONALITY - KİMLİK DOĞRULAMA FORMU FONKSİYONLARI
// ========================================

/**
 * Giriş formu gönderim işlemini yönetir
 */
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    console.group('Login Form Submission');
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    console.log('Login data:', { email, password, rememberMe });
    
    // Form validation - Form doğrulama
    if (!email || !password) {
        console.error('[Login] Validation failed - missing required fields');
        alert('Lütfen e-posta ve şifre alanlarını doldurun.');
        console.groupEnd();
        return;
    }
    
    // Email validation - E-posta doğrulama
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        console.error('[Login] Invalid email format');
        alert('Lütfen geçerli bir e-posta adresi girin.');
        console.groupEnd();
        return;
    }
    
    // Simulate login - Giriş işlemini simüle et
    console.log('[Login] Validation passed, processing login...');
    
    // Mock user data
    const mockUser = {
        name: email.split('@')[0],
        email: email,
        id: Date.now()
    };
    
    // Handle user login
    handleUserLogin(mockUser);
    
    // Reset form and close modal - Formu temizle ve modal'ı kapat
    loginForm.reset();
    closeModal(loginModal);
    
    console.log('[Login] Login successful');
    console.groupEnd();
});

/**
 * Kayıt formu gönderim işlemini yönetir
 */
registerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    console.group('Register Form Submission');
    
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const phone = document.getElementById('registerPhone').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const termsAccepted = document.getElementById('termsAccepted').checked;
    
    console.log('Register data:', { name, email, phone, password, confirmPassword, termsAccepted });
    
    // Form validation - Form doğrulama
    if (!name || !email || !phone || !password || !confirmPassword) {
        console.error('[Register] Validation failed - missing required fields');
        alert('Lütfen tüm zorunlu alanları doldurun.');
        console.groupEnd();
        return;
    }
    
    // Email validation - E-posta doğrulama
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        console.error('[Register] Invalid email format');
        alert('Lütfen geçerli bir e-posta adresi girin.');
        console.groupEnd();
        return;
    }
    
    // Password validation - Şifre doğrulama
    if (password.length < 6) {
        console.error('[Register] Password too short');
        alert('Şifre en az 6 karakter olmalıdır.');
        console.groupEnd();
        return;
    }
    
    // Password confirmation - Şifre onayı
    if (password !== confirmPassword) {
        console.error('[Register] Passwords do not match');
        alert('Şifreler eşleşmiyor.');
        console.groupEnd();
        return;
    }
    
    // Terms acceptance - Şartlar kabulü
    if (!termsAccepted) {
        console.error('[Register] Terms not accepted');
        alert('Kullanım şartlarını kabul etmelisiniz.');
        console.groupEnd();
        return;
    }
    
    // Simulate registration - Kayıt işlemini simüle et
    console.log('[Register] Validation passed, processing registration...');
    
    // Show success message - Başarı mesajını göster
    alert('Kayıt başarılı! Giriş yapabilirsiniz.');
    
    // Reset form and close modal - Formu temizle ve modal'ı kapat
    registerForm.reset();
    closeModal(registerModal);
    
    console.log('[Register] Registration successful');
    console.groupEnd();
});

// ========================================
// MODAL SWITCHING - MODAL GEÇİŞLERİ
// ========================================

/**
 * Giriş modalından kayıt modalına geçiş
 */
document.querySelector('.switch-to-register').addEventListener('click', function(e) {
    e.preventDefault();
    console.log('[Auth] Switching from login to register modal');
    closeModal(loginModal);
    setTimeout(() => openModal(registerModal), 300);
});

/**
 * Kayıt modalından giriş modalına geçiş
 */
document.querySelector('.switch-to-login').addEventListener('click', function(e) {
    e.preventDefault();
    console.log('[Auth] Switching from register to login modal');
    closeModal(registerModal);
    setTimeout(() => openModal(loginModal), 300);
});

// ========================================
// USER LOGOUT - KULLANICI ÇIKIŞI
// ========================================

/**
 * Çıkış yap butonuna tıklandığında
 */
logoutBtn.addEventListener('click', function() {
    console.log('[User] Logout button clicked');
    handleUserLogout();
});

// ========================================
// MOBILE MENU FUNCTIONALITY - MOBİL MENÜ FONKSİYONLARI
// ========================================

/**
 * Mobil menü butonuna tıklandığında menüyü açar/kapatır
 */
mobileMenuBtn.addEventListener('click', function() {
    console.log('[Navigation] Mobile menu button clicked');
    navMenu.classList.toggle('active');
});

// ========================================
// SMOOTH SCROLLING - YUMUŞAK KAYDIRMA
// ========================================

/**
 * Navigasyon linklerinde yumuşak kaydırma sağlar
 * Sayfa içi linklere tıklandığında smooth scroll yapar
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            console.log('[Navigation] Scrolling to:', this.getAttribute('href'));
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Mobil menü açıksa kapat
            navMenu.classList.remove('active');
        }
    });
});

// ========================================
// CONTACT FORM FUNCTIONALITY - İLETİŞİM FORMU FONKSİYONLARI
// ========================================

/**
 * İletişim formu gönderim işlemini yönetir
 * Form validasyonu yapar ve başarı mesajı gösterir
 */
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    console.group('Contact Form Submission');
    console.log('Form submitted with data:', {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        message: document.getElementById('message').value
    });
    
    // Form validation - Form doğrulama
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    if (!name || !email || !message) {
        console.error('[Form] Validation failed - missing required fields');
        alert('Lütfen tüm zorunlu alanları doldurun.');
        console.groupEnd();
        return;
    }
    
    // Email validation - E-posta doğrulama
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        console.error('[Form] Invalid email format');
        alert('Lütfen geçerli bir e-posta adresi girin.');
        console.groupEnd();
        return;
    }
    
    // Simulate form submission - Form gönderimini simüle et
    console.log('[Form] Validation passed, processing submission...');
    
    // Show success message - Başarı mesajını göster
    alert('Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.');
    
    // Reset form - Formu temizle
    contactForm.reset();
    
    console.log('[Form] Form submitted successfully');
    console.groupEnd();
});

// ========================================
// SCROLL EVENTS - KAYDIRMA OLAYLARI
// ========================================

/**
 * Sayfa kaydırıldığında header arka planını değiştirir
 * Scroll pozisyonuna göre header'ın görünümünü ayarlar
 */
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(37, 99, 235, 0.95)';
    } else {
        header.style.background = 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))';
    }
});

// ========================================
// PAGE LOAD EVENTS - SAYFA YÜKLEME OLAYLARI
// ========================================

/**
 * Sayfa tamamen yüklendiğinde çalışır
 * Sayfa bilgilerini loglar ve başlangıç ayarlarını yapar
 */
window.addEventListener('load', function() {
    console.log('[Page] Page loaded successfully');
    console.log('[Page] Logo image path:', document.querySelector('.logo img').src);
    console.log('[Page] Total features:', document.querySelectorAll('.feature-card').length);
    console.log('[Page] Total products:', productCards.length);
    console.log('[Page] Auth modals initialized');
    
    // Initialize components
    initializeProductFilters();
    initializeProductSelection();
    initializeQuickActions();
});

// ========================================
// IMAGE ERROR HANDLING - RESİM HATA YÖNETİMİ
// ========================================

/**
 * Logo resmi yüklenemediğinde hata yönetimi yapar
 * Resim yüklenemezse gizler
 */
document.querySelector('.logo img').addEventListener('error', function() {
    console.error('[Image] Logo image failed to load');
    this.style.display = 'none';
});

// ========================================
// INTERSECTION OBSERVER - KESİŞİM GÖZLEMCİSİ
// ========================================

/**
 * Özellik kartlarının scroll animasyonunu yönetir
 * Kartlar görünür olduğunda fade-in animasyonu yapar
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

/**
 * Tüm özellik kartlarını gözlemler
 * Başlangıçta kartları gizli yapar ve animasyon için hazırlar
 */
document.querySelectorAll('.feature-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ========================================
// UTILITY FUNCTIONS - YARDIMCI FONKSİYONLAR
// ========================================

/**
 * Sayfa yüklendiğinde tüm fonksiyonların hazır olduğunu kontrol eder
 */
function checkPageReadiness() {
    const requiredElements = [
        mobileMenuBtn, navMenu, contactForm, loginBtn, registerBtn,
        loginModal, registerModal, modalOverlay, closeLoginModal,
        closeRegisterModal, loginForm, registerForm, userMenu, userName,
        logoutBtn, totalAssets, dailyGain, totalGain, addFundsBtn,
        withdrawBtn, transferBtn, investBtn
    ];
    
    const missingElements = requiredElements.filter(el => !el);
    
    if (missingElements.length > 0) {
        console.error('[Page] Required DOM elements not found:', missingElements);
        return false;
    }
    
    console.log('[Page] All required elements found, page ready');
    return true;
}

// Sayfa hazır olduğunda kontrol et
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', checkPageReadiness);
} else {
    checkPageReadiness();
} 