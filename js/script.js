// ===================================
// WISATA RELIGI - ENHANCED JAVASCRIPT
// ===================================

// Gallery destination data
const destinationData = {
    'menara-kudus': {
        title: 'Menara Kudus',
        location: 'Kudus, Jawa Tengah',
        image: 'img/menarakudus.jpg',
        description: 'Menara Kudus adalah sebuah arsitektur bersejarah yang terletak di kompleks Masjid Menara Kudus, Kabupaten Kudus, Jawa Tengah. Menara Kudus didirikan oleh Sunan Kudus. Berdasarkan prasasti yang ada, Masjid Menara Kudus didirikan pada tahun 1549 M (956 H). Sunan Kudus menggunakan bangunan masjid ini untuk berdakwah dan menyebarkan ajaran Islam. Dengan arsitektur yang memadukan elemen Hindu-Buddha dan Islam, Sunan Kudus menunjukkan toleransi dan menghargai tradisi masyarakat setempat yang saat itu masih banyak memeluk agama Hindu dan Buddha. Menara ini terbuat dari batu bata merah, bahan umum dalam konstruksi candi Jawa kuno, lebih menyerupai gaya bangunan Hindu-Budha daripada menara Islam pada umumnya.'
    },
    'gereja-blenduk': {
        title: 'Gereja Blenduk',
        location: 'Semarang, Jawa Tengah',
        image: 'img/gerejablenduk.jpg',
        description: 'Gereja Blenduk adalah gereja Protestan tertua di Jawa Tengah yang terletak di kawasan Kota Lama Semarang. Dikenal secara resmi sebagai GPIB Immanuel Semarang, gereja ini dibangun pada tahun 1753 dan merupakan salah satu peninggalan arsitektur kolonial Belanda yang paling terkenal di Indonesia. Nama "Blenduk" sendiri berasal dari bahasa Jawa yang berarti "berbentuk kubah," merujuk pada atapnya yang berbentuk kubah besar, menjadikan gereja ini ikonik dengan ciri khas arsitektur Eropa. Gereja ini memiliki nilai sejarah yang tinggi, menjadikannya sebagai salah satu situs heritage yang paling banyak dikunjungi di Kota Lama Semarang.'
    },
    'pura-besakih': {
        title: 'Pura Besakih',
        location: 'Karangasem, Bali',
        image: 'img/purabesakih.jpg',
        description: 'Pura Besakih adalah pura terbesar dan paling suci di Bali, menjadi pusat spiritual umat Hindu yang terletak di Desa Besakih, Kabupaten Karangasem. Pura Besakih didirikan oleh Rsi Markandeya, seorang tokoh spiritual dari Jawa yang membawa ajaran Hindu ke Bali pada abad ke-8. Pura Besakih telah bertahan dari berbagai bencana, termasuk letusan Gunung Agung pada tahun 1963 yang merusak sebagian kompleks pura tetapi tidak menghancurkan bangunan utamanya. Peristiwa ini dianggap sebagai pertanda sakral, mengingat kompleks utama Pura Besakih tetap utuh meskipun berada dalam jalur lava. Hal ini semakin memperkuat keyakinan masyarakat Bali akan kesucian dan keajaiban Pura Besakih.'
    },
    'klenteng': {
        title: 'Klenteng Kwan Sing Bio',
        location: 'Tuban, Jawa Timur',
        image: 'img/klentengkwansingbio.jpg',
        description: 'Klenteng Kwan Sing Bio adalah kelenteng besar dan terkenal yang terletak di Tuban, Jawa Timur. Klenteng Kwan Sing Bio dibangun sebagai tempat ibadah bagi umat Tridharma (Taoisme, Konghucu, dan Buddha). Keunikan dari kelenteng ini adalah bahwa ia menjadi satu-satunya kelenteng di Indonesia yang menghadap langsung ke laut. Klenteng Kwan Sing Bio diyakini dibangun pada abad ke-18 oleh perantau Tionghoa yang datang ke pesisir utara Jawa, khususnya di wilayah Tuban, yang pada saat itu merupakan pelabuhan besar. Mereka membangun klenteng ini sebagai tempat berdoa dan memohon perlindungan kepada para dewa agar selamat dalam perjalanan mereka di laut.'
    },
    'borobudur': {
        title: 'Candi Borobudur',
        location: 'Magelang, Jawa Tengah',
        image: 'img/candiborobudur.jpg',
        description: 'Candi Borobudur adalah salah satu situs arkeologi Buddha terbesar dan termegah di dunia yang terletak di Magelang, Jawa Tengah, Indonesia. Dibangun pada masa Dinasti Syailendra sekitar abad ke-8 hingga abad ke-9. Borobudur memiliki struktur megah berbentuk piramida berundak, dihiasi oleh lebih dari 2.500 relief dan 500 patung Buddha, menjadikannya tidak hanya sebagai tempat ibadah, tetapi juga sebagai karya seni yang kaya akan simbolisme Buddha. Pada tahun 1991, Borobudur diakui sebagai Situs Warisan Dunia UNESCO karena nilai sejarah, keagamaan, dan artistiknya yang luar biasa. Borobudur memiliki lebih dari 2.500 panel relief yang menggambarkan kisah-kisah kehidupan Sang Buddha, ajaran moral, dan konsep kehidupan yang ideal. Relief ini tidak hanya bernilai spiritual, tetapi juga merekam berbagai aspek kehidupan masyarakat kuno, seperti pertanian, perdagangan, dan budaya.'
    },
    'sunan-ampel': {
        title: 'Makam Sunan Ampel',
        location: 'Surabaya, Jawa Timur',
        image: 'img/makamsunanampel.jpg',
        description: 'Makam Sunan Ampel adalah kompleks makam yang terletak di kawasan Ampel, Surabaya, Jawa Timur, yang menjadi tempat peristirahatan terakhir salah satu Wali Songo, yaitu Sunan Ampel. Sunan Ampel adalah nama lain dari Raden Rahmat, lahir di Champa (wilayah yang kini menjadi bagian dari Vietnam) sekitar tahun 1401. Beliau seorang ulama besar dan salah satu penyebar agama Islam di tanah Jawa pada abad ke-15. Makam ini menjadi destinasi wisata religi yang penting dan menarik bagi peziarah dari seluruh Indonesia. Kompleks makam ini memiliki gaya arsitektur tradisional Jawa dengan ukiran dan dekorasi yang mencerminkan pengaruh Islam.'
    }
};

// ===================================
// DOM ELEMENTS
// ===================================
const navbar = document.getElementById('navbar');
const navbarNav = document.getElementById('navbarNav');
const menuToggle = document.getElementById('menu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTop = document.getElementById('backToTop');
const galleryModal = document.getElementById('galleryModal');
const modalClose = document.getElementById('modalClose');
const galleryExpands = document.querySelectorAll('.gallery-expand');
const contactForm = document.getElementById('contactForm');

// ===================================
// NAVBAR SCROLL EFFECT
// ===================================
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add scrolled class when scrolling down
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Show/hide back to top button
    if (currentScroll > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
    
    lastScroll = currentScroll;
});

// ===================================
// MOBILE MENU TOGGLE
// ===================================
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navbarNav.classList.toggle('active');
    document.body.style.overflow = navbarNav.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking nav links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navbarNav.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!menuToggle.contains(e.target) && !navbarNav.contains(e.target)) {
        menuToggle.classList.remove('active');
        navbarNav.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ===================================
// ACTIVE NAV LINK ON SCROLL
// ===================================
const sections = document.querySelectorAll('section[id]');

function setActiveNavLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');
        const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            correspondingLink?.classList.add('active');
        }
    });
}

window.addEventListener('scroll', setActiveNavLink);

// ===================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Don't prevent default for empty or just # href
        if (href === '#' || href === '') return;
        
        e.preventDefault();
        
        const target = document.querySelector(href);
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// BACK TO TOP BUTTON
// ===================================
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===================================
// GALLERY MODAL
// ===================================
galleryExpands.forEach(button => {
    button.addEventListener('click', () => {
        const destinationKey = button.getAttribute('data-destination');
        const destination = destinationData[destinationKey];
        
        if (destination) {
            document.getElementById('modalImg').src = destination.image;
            document.getElementById('modalTitle').textContent = destination.title;
            document.getElementById('modalLocation').textContent = destination.location;
            document.getElementById('modalDescription').textContent = destination.description;
            
            galleryModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close modal
modalClose.addEventListener('click', closeModal);

galleryModal.addEventListener('click', (e) => {
    if (e.target === galleryModal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && galleryModal.classList.contains('active')) {
        closeModal();
    }
});

function closeModal() {
    galleryModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ===================================
// CONTACT FORM WHATSAPP AUTO SEND
// ===================================
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Ambil isi form
    let nama    = document.getElementById("name").value;
    let email   = document.getElementById("email").value;
    let phone   = document.getElementById("phone").value;
    let subject = document.getElementById("subject").value;
    let message = document.getElementById("message").value;

    // Nomor WhatsApp tujuan (format internasional)
    let nomorWA = "6281392813981";

    // Isi pesan otomatis dari form (tanpa kata tambahan seperti Halo...)
    let text =
        "Halo Admin Wisata Religi Nusantara \n" +
        "Saya ingin bertanya mengenai layanan.\n\n" +

        "Nama: " + nama + "\n" +
        "Email: " + email + "\n" +
        "WhatsApp: " + phone + "\n" +
        "Subjek: " + subject + "\n\n" +
        message;

    // Buat link WhatsApp
    let url = "https://wa.me/" + nomorWA + "?text=" + encodeURIComponent(text);

    // Buka WhatsApp
    window.open(url, "_blank");

    // Reset form setelah klik
    contactForm.reset();
});

// ===================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for fade-in animation
const animatedElements = document.querySelectorAll('.section-header, .about-grid, .service-card, .gallery-item, .info-card');

animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ===================================
// SCROLL REVEAL ANIMATIONS WITH STAGGER
// ===================================
const staggerElements = document.querySelectorAll('.service-card');
staggerElements.forEach((element, index) => {
    element.style.transitionDelay = `${index * 0.1}s`;
});

// ===================================
// LAZY LOADING IMAGES
// ===================================
const images = document.querySelectorAll('img[loading="lazy"]');

if ('loading' in HTMLImageElement.prototype) {
    // Browser supports native lazy loading
    images.forEach(img => {
        img.src = img.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ===================================
// PERFORMANCE: DEBOUNCE SCROLL EVENTS
// ===================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to scroll event handlers
const debouncedScrollHandler = debounce(() => {
    setActiveNavLink();
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// ===================================
// INITIALIZE FEATHER ICONS
// ===================================
// Feather icons are initialized in HTML, but reinitialize after dynamic content
setTimeout(() => {
    if (typeof feather !== 'undefined') {
        feather.replace();
    }
}, 100);

// ===================================
// PAGE LOAD ANIMATION
// ===================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Initialize Feather icons again after page load
    if (typeof feather !== 'undefined') {
        feather.replace();
    }
});

// ===================================
// PREVENT FLASH OF UNSTYLED CONTENT
// ===================================
document.documentElement.style.setProperty('--scroll-behavior', 'smooth');

// ===================================
// CONSOLE MESSAGE
// ===================================
console.log('%c🕌 Wisata Religi Nusantara', 'font-size: 20px; color: #8B6F47; font-weight: bold;');
console.log('%cDesigned with ❤️ by irfanramadhan', 'font-size: 12px; color: #A78A5E;');
console.log('%cMenjelajahi keindahan spiritual Indonesia', 'font-size: 12px; color: #6B5535; font-style: italic;');