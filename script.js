// --- 1. HANDLING LOADING SCREEN ---
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    setTimeout(() => {
        loader.style.display = 'none';
        // Memicu animasi elemen hero setelah loading selesai
        document.querySelector('.hero-content').classList.add('active');
    }, 1000);
});

// --- 2. MODAL INTERACTION LOGIC (POP-UPS) ---
// Fungsi membuka modal berdasarkan ID
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = "block";
        document.body.style.overflow = "hidden"; // Mencegah scroll background
    }
}

// Fungsi menutup modal
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto"; // Mengaktifkan scroll kembali
    }
}

// Menutup modal jika user klik di luar area konten modal
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
        document.body.style.overflow = "auto";
    }
}

// --- 3. SCROLL ANIMATIONS (INTERSECTION OBSERVER) ---
// Membuat elemen muncul saat di-scroll agar website terasa "hidup"
const observerOptions = {
    threshold: 0.2 // Animasi mulai saat 20% elemen terlihat
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target); // Hanya animasi sekali agar performa terjaga
        }
    });
}, observerOptions);

// Targetkan semua card dan fitur untuk di-animasi
const animatedElements = document.querySelectorAll('.card, .feature-item, .section-title');
animatedElements.forEach(el => {
    el.style.opacity = '0'; // Sembunyikan awal
    el.style.transform = 'translateY(30px)'; // Posisi awal agak ke bawah
    el.style.transition = 'all 0.8s ease-out'; // Durasi animasi
    observer.observe(el);
});

// CSS Injection untuk kelas animasi JS
const styleSheet = document.createElement("style");
styleSheet.innerText = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(styleSheet);

// --- 4. NAVBAR SCROLL EFFECT ---
// Navbar menjadi solid saat di-scroll ke bawah
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(26, 26, 46, 1)';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
    } else {
        navbar.style.background = 'rgba(26, 26, 46, 0.9)';
        navbar.style.boxShadow = 'none';
    }
});

// --- 5. GLITCH TEXT EFFECT (Simulasi Keren) ---
// Menambah efek futuristik pada teks header sesekali
const glitchText = document.querySelector('.glitch');
setInterval(() => {
    glitchText.style.textShadow = '2px 0 red, -2px 0 blue';
    setTimeout(() => {
        glitchText.style.textShadow = '2px 2px 10px rgba(0,0,0,0.5)';
    }, 100);
}, 3000);