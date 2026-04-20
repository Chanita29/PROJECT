// 1. ฟังก์ชันเลื่อน Slider Gallery
function scrollSlider(direction) {
    const slider = document.getElementById('slider');
    if (slider) {
        // เลื่อนไปตามความกว้างของรูปภาพ 1 ใบ + gap
        const scrollAmount = 320; 
        slider.scrollBy({
            left: direction * scrollAmount,
            behavior: 'smooth'
        });
    }
}

// 2. Smooth Scroll ไปยัง Section ต่างๆ
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// 3. Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 4. ระบบ Star Rating (เลือกดาว)
document.querySelectorAll('.star-item').forEach(star => {
    star.addEventListener('click', function() {
        const val = this.getAttribute('data-value');
        document.getElementById('revStarHidden').value = val;
        
        // ล้างสถานะสีดาวก่อนหน้า
        document.querySelectorAll('.star-item').forEach(s => s.classList.remove('selected'));
        // ใส่สถานะให้ดวงที่เลือก
        this.classList.add('selected');
    });
});

// 5. ระบบส่งรีวิว (Postcard)
const reviewForm = document.getElementById('reviewForm');
if (reviewForm) {
    reviewForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('revName').value;
        const rating = document.getElementById('revStarHidden').value;
        const message = document.getElementById('revMessage').value;
        const reviewList = document.getElementById('reviewList');

        // สร้าง Card รีวิวใหม่
        const card = document.createElement('div');
        card.className = 'review-card fade-in appear';
        card.innerHTML = `
            <div class="stars">${"⭐".repeat(rating)}</div>
            <p>"${message}"</p>
            <span class="customer">- คุณ${name}</span>
        `;

        // เพิ่มไปด้านบนสุด
        reviewList.prepend(card);
        
        // ล้างข้อมูลในฟอร์ม
        this.reset();
        document.querySelectorAll('.star-item').forEach(s => s.classList.remove('selected'));
        alert('ขอบคุณสำหรับจดหมายรีวิวครับ!');
    });
}

// 6. Reveal Animations (Intersection Observer)
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('appear');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// 7. ป้องกันการส่งฟอร์มจองโต๊ะ (สำหรับ Demo)
const resForm = document.getElementById('reservationForm');
if (resForm) {
    resForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('การจองของคุณถูกส่งเรียบร้อยแล้ว! เราจะติดต่อกลับโดยเร็วที่สุด');
        resForm.reset();
    });
}