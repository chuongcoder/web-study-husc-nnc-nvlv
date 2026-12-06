document.addEventListener('DOMContentLoaded', function() {
    const toast = document.getElementById('loginToast');
    let toastTimer = null;

    function showLoginNotice(customText) {
        if (!toast) return;
        toast.textContent = customText || 'Vui lòng đăng nhập để truy cập nội dung này!';
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function() {
            toast.classList.remove('show');
        }, 2400);
    }

    document.querySelectorAll('.require-login').forEach(function(el) {
        el.addEventListener('click', function(e) {
            e.preventDefault();
            showLoginNotice('Vui lòng bấm "Đăng nhập" để tiếp tục!');
        });
    });

    const headerSearchForm = document.getElementById('headerSearchForm');
    if (headerSearchForm) {
        headerSearchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showLoginNotice('Vui lòng đăng nhập để tìm kiếm khóa học!');
        });
    }

    const consultForm = document.getElementById('consultForm');
    if (consultForm) {
        consultForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showLoginNotice('Đã ghi nhận thông tin tư vấn của bạn!');
            e.target.reset();
        });
    }

    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showLoginNotice('Đăng ký nhận bản tin thành công!');
            e.target.reset();
        });
    }

    const slides = document.querySelectorAll('.banner-slide');
    const dots = document.querySelectorAll('.banner-dots .dot');
    let currentSlide = 0;

    function goToSlide(index) {
        if (!slides.length) return;
        slides.forEach(function(s, i) {
            s.classList.toggle('active', i === index);
        });
        dots.forEach(function(d, i) {
            d.classList.toggle('active', i === index);
        });
        currentSlide = index;
    }

    dots.forEach(function(dot) {
        dot.addEventListener('click', function() {
            const idx = Number(dot.getAttribute('data-slide')) || 0;
            goToSlide(idx);
        });
    });

    if (slides.length > 1) {
        setInterval(function() {
            goToSlide((currentSlide + 1) % slides.length);
        }, 5000);
    }

    document.querySelectorAll('.countdown-card').forEach(function(card) {
        let totalSeconds = parseInt(card.getAttribute('data-seconds'), 10) || 0;
        const daysEl = card.querySelector('.days');
        const hoursEl = card.querySelector('.hours');
        const minsEl = card.querySelector('.minutes');
        const secsEl = card.querySelector('.seconds');

        function renderClock() {
            if (totalSeconds < 0) totalSeconds = 0;
            const d = Math.floor(totalSeconds / 86400);
            const h = Math.floor((totalSeconds % 86400) / 3600);
            const m = Math.floor((totalSeconds % 3600) / 60);
            const s = totalSeconds % 60;

            if (daysEl) daysEl.textContent = String(d).padStart(2, '0');
            if (hoursEl) hoursEl.textContent = String(h).padStart(2, '0');
            if (minsEl) minsEl.textContent = String(m).padStart(2, '0');
            if (secsEl) secsEl.textContent = String(s).padStart(2, '0');
        }

        renderClock();
        setInterval(function() {
            if (totalSeconds > 0) {
                totalSeconds -= 1;
                renderClock();
            }
        }, 1000);
    });
});