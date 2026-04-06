/**
 * LuxeEats 2026 Core Logic
 * Handles Translation, Theme, and Page Transitions
 */

const translations = {
    en: {
        brand: "LuxeEats",
        heroT: "Luxury Dining Delivered To Your Door",
        heroS: "Experience the finest cuisine from top-rated restaurants with 2026-speed delivery.",
        orderNow: "Order Now",
        exploreMenu: "Explore Menu",
        popular: "Popular Choices",
        categories: "Categories",
        darkMode: "Dark Mode",
        lightMode: "Light Mode",
        lang: "Language",
        cartTitle: "Your Cart",
        addToCart: "Add to Cart",
        checkout: "Checkout",
        total: "Total",
    },
    ur: {
        brand: "لکس ایٹس",
        heroT: "لگژری کھانا آپ کی دہلیز پر",
        heroS: "2026 کی تیز ترین ڈیلیوری کے ساتھ ٹاپ ریٹیڈ ریستوراں سے بہترین کھانے کا تجربہ کریں۔",
        orderNow: "ابھی آرڈر کریں",
        exploreMenu: "مینیو دیکھیں",
        popular: "مشہور انتخاب",
        categories: "اقسام",
        darkMode: "ڈارک موڈ",
        lightMode: "لائٹ موڈ",
        lang: "زبان",
        cartTitle: "آپ کا کارٹ",
        addToCart: "کارٹ میں شامل کریں",
        checkout: "چیک آؤٹ",
        total: "کل رقم",
    },
    ar: {
        brand: "لكس إيتس",
        heroT: "تناول الطعام الفاخر يصل إلى باب منزلك",
        heroS: "استمتع بأرقى المأكولات من المطاعم الأعلى تقييمًا مع توصيل بسرعة 2026.",
        orderNow: "اطلب الآن",
        exploreMenu: "استكشف القائمة",
        popular: "الخيارات الشعبية",
        categories: "الفئات",
        darkMode: "الوضع الداكن",
        lightMode: "الوضع الفاتح",
        lang: "اللغة",
        cartTitle: "سلتك",
        addToCart: "أضف إلى السلة",
        checkout: "إتمام الشراء",
        total: "المجموع",
    },
    fr: {
        brand: "LuxeEats",
        heroT: "La gastronomie de luxe à votre porte",
        heroS: "Découvrez la cuisine des meilleurs restaurants avec une livraison ultra-rapide.",
        orderNow: "Commandez",
        popular: "Populaire",
        categories: "Catégories",
        cartTitle: "Votre Panier"
    },
    de: {
        brand: "LuxeEats",
        heroT: "Luxuriöses Essen bis an Ihre Haustür",
        heroS: "Erleben Sie feinste Küche aus erstklassigen Restaurants mit 2026-Geschwindigkeit.",
        orderNow: "Jetzt bestellen",
        popular: "Beliebt",
        categories: "Kategorien",
        cartTitle: "Ihr Warenkorb"
    },
    es: {
        brand: "LuxeEats",
        heroT: "Cena de lujo entregada en su puerta",
        heroS: "Experimente la mejor cocina de los mejores restaurantes con entrega rápida.",
        orderNow: "Ordenar ahora",
        popular: "Popular",
        categories: "Categorías",
        cartTitle: "Su Carrito"
    },
    zh: {
        brand: "LuxeEats",
        heroT: "豪华餐饮送达您的门口",
        heroS: "以 2026 年的速度体验顶级餐厅的最精致美食。",
        orderNow: "立即下单",
        popular: "热门选择",
        categories: "类别",
        cartTitle: "您的购物车"
    },
    tr: {
        brand: "LuxeEats",
        heroT: "Lüks Yemek Kapınıza Teslim Edilsin",
        heroS: "En iyi restoranlardan en iyi mutfağı 2026 hızıyla deneyimleyin.",
        orderNow: "Şimdi Sipariş Ver",
        popular: "Popüler",
        categories: "Kategoriler",
        cartTitle: "Sepetiniz"
    },
    it: {
        brand: "LuxeEats",
        heroT: "Cena di lusso consegnata a casa tua",
        heroS: "Prova la migliore cucina dei migliori ristoranti con consegna rapida.",
        orderNow: "Ordina ora",
        popular: "Popolare",
        categories: "Categorie",
        cartTitle: "Il tuo carrello"
    },
    hi: {
        brand: "लक्ज़री डाइनिंग",
        heroT: "लक्ज़री डाइनिंग आपके दरवाजे पर",
        heroS: "2026 की गति से शीर्ष रेटेड रेस्तरां से बेहतरीन व्यंजनों का अनुभव करें।",
        orderNow: "अभी ऑर्डर करें",
        popular: "लोकप्रिय",
        categories: "श्रेणियां",
        cartTitle: "आपका कार्ट"
    }
};

class AppEngine {
    constructor() {
        this.currentLang = localStorage.getItem('luxe-lang') || 'en';
        this.currentTheme = localStorage.getItem('luxe-theme') || 'dark';
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.applyLanguage(this.currentLang);
        this.setupEventListeners();
        this.initGSAP();
    }

    applyTheme(theme) {
        document.documentElement.className = theme;
        localStorage.setItem('luxe-theme', theme);
        const themeBtn = document.getElementById('theme-toggle');
        if (themeBtn) {
            themeBtn.innerHTML = theme === 'dark' ? '<i class="ri-sun-line"></i>' : '<i class="ri-moon-line"></i>';
        }
    }

    applyLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('luxe-lang', lang);
        document.documentElement.lang = lang;
        document.documentElement.dir = ['ur', 'ar'].includes(lang) ? 'rtl' : 'ltr';

        // Update all data-i18n elements
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.innerText = translations[lang][key];
            }
        });
    }

    setupEventListeners() {
        // Theme toggle
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.onclick = () => {
                const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
                this.currentTheme = newTheme;
                this.applyTheme(newTheme);
            };
        }

        // Language toggle
        const langToggle = document.getElementById('lang-select');
        if (langToggle) {
            langToggle.onchange = (e) => this.applyLanguage(e.target.value);
            langToggle.value = this.currentLang;
        }

        // Mobile Menu Logic
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const closeMobileMenu = document.getElementById('close-mobile-menu');

        if (mobileMenuBtn && mobileMenu && closeMobileMenu) {
            mobileMenuBtn.onclick = () => {
                mobileMenu.classList.remove('-translate-x-full');
            };
            closeMobileMenu.onclick = () => {
                mobileMenu.classList.add('-translate-x-full');
            };
            // Close on link click
            mobileMenu.querySelectorAll('a').forEach(link => {
                link.onclick = () => mobileMenu.classList.add('-translate-x-full');
            });
        }

        // Navigation
        window.addEventListener('scroll', () => {
            const nav = document.getElementById('navbar');
            if (window.scrollY > 50) {
                nav.classList.add('glass-effect', 'shadow-lg');
            } else {
                nav.classList.remove('glass-effect', 'shadow-lg');
            }
        });
    }

    initGSAP() {
        // Basic GSAP Setup
        if (typeof gsap !== 'undefined') {
            gsap.from(".hero-animate", {
                duration: 1.5,
                y: 100,
                opacity: 0,
                stagger: 0.2,
                ease: "power4.out"
            });
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.luxeApp = new AppEngine();
});
