const products = [
    {
        id: 1,
        name: "Camisa Regular Fit",
        price: "450.000 Gs",
        image: "catalogo/Screenshot 2026-03-10 112041.png",
        category: "camisas",
        brand: "Timberland"
    },
    {
        id: 2,
        name: "T-Shirt Summer",
        price: "290.000 Gs",
        image: "catalogo/Screenshot 2026-03-10 112045.png",
        category: "remeras",
        brand: "Timberland"
    },
    {
        id: 3,
        name: "Combo Essential",
        price: "680.000 Gs",
        image: "catalogo/Screenshot 2026-03-10 112051.png",
        category: "remeras",
        brand: "Timberland"
    },
    {
        id: 4,
        name: "Chino Pant Premium",
        price: "520.000 Gs",
        image: "catalogo/Screenshot 2026-03-10 112056.png",
        category: "pantalones",
        brand: "Tommy Hilfiger"
    },
    {
        id: 5,
        name: "Classic Polo Piqué",
        price: "350.000 Gs",
        image: "catalogo/Screenshot 2026-03-10 112100.png",
        category: "remeras",
        brand: "Lacoste"
    },
    {
        id: 6,
        name: "Lightweight Jacket",
        price: "850.000 Gs",
        image: "catalogo/Screenshot 2026-03-10 112110.png",
        category: "camperas",
        brand: "Calvin Klein"
    },
    {
        id: 7,
        name: "Denim Shirt Original",
        price: "480.000 Gs",
        image: "catalogo/Screenshot 2026-03-10 112116.png",
        category: "camisas",
        brand: "Timberland"
    },
    {
        id: 8,
        name: "Iconic Crewneck",
        price: "390.000 Gs",
        image: "catalogo/Screenshot 2026-03-10 112121.png",
        category: "remeras",
        brand: "Tommy Hilfiger"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const productGrid = document.getElementById('product-grid');
    const filterBtns = document.querySelectorAll('.filter-lux-btn');
    const navbar = document.querySelector('.nav-lux');
    const mobileToggle = document.querySelector('.mobile-toggle-lux');
    const mobileMenu = document.querySelector('.mobile-menu-lux');
    const menuClose = document.querySelector('.menu-close-lux');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    // 1. Mobile Menu Logic
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (menuClose) {
        menuClose.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // 2. Rendering with Smooth Transitions
    function renderProducts(filter = 'all') {
        productGrid.style.opacity = '0';
        
        setTimeout(() => {
            productGrid.innerHTML = '';
            const filtered = filter === 'all' 
                ? products 
                : products.filter(p => p.category === filter);

            filtered.forEach((product, index) => {
                const item = document.createElement('div');
                item.className = 'product-vessel reveal';
                item.style.transitionDelay = `${index * 0.05}s`;
                item.innerHTML = `
                    <div class="product-img-vessel">
                        <img src="${product.image}" alt="${product.name}" loading="lazy">
                    </div>
                    <div class="product-info-lux">
                        <p class="product-brand-lux">${product.brand}</p>
                        <h3 class="product-name-lux">${product.name}</h3>
                        <p class="product-price-lux">${product.price}</p>
                        <a href="https://wa.me/595971431919?text=Hola! Me interesa en Ñemondé el producto: ${product.name}" class="product-link-lux">Detalles Vía WhatsApp</a>
                    </div>
                `;
                productGrid.appendChild(item);
            });

            productGrid.style.opacity = '1';
            initRevealObserver();
        }, 400);
    }

    // 2. Filter Interaction
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.dataset.filter);
        });
    });

    // 3. Scroll Reveal Logic (Intersection Observer)
    function initRevealObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.reveal').forEach(el => {
            observer.observe(el);
        });
    }

    // 4. Parallax & Nav Effects
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        // Nav background
        if (scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Parallax result for hero
        const parallaxImg = document.querySelector('.parallax-bg');
        if (parallaxImg) {
            parallaxImg.style.transform = `translateY(${scrollY * 0.3}px)`;
        }
    });

    // Initial Execution
    renderProducts();
});
