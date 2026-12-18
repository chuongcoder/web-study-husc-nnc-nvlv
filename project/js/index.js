document.addEventListener('DOMContentLoaded', function() {
    const currentUser = JSON.parse(localStorage.getItem('mapstudy_user') || 'null');
    if (currentUser) {
        const fullName = currentUser.fullName || 'Nguyễn Ngọc Chương';
        const username = currentUser.username || '26t1050011';
        const initial = fullName.trim().charAt(0).toUpperCase();

        const setText = function(id, text) {
            const el = document.getElementById(id);
            if (el) el.textContent = text;
        };

        setText('headerAvatarLetter', initial);
        setText('headerFullName', fullName);
        setText('sidebarAvatarLetter', initial);
        setText('sidebarFullName', fullName);
        setText('sidebarUsername', '@' + username);
        setText('welcomeFullName', fullName);
    }

    function handleLogout() {
        localStorage.removeItem('mapstudy_user');
        window.location.href = 'dang-nhap.html';
    }

    const headerLogoutBtn = document.getElementById('headerLogoutBtn');
    const sidebarLogoutBtn = document.getElementById('sidebarLogoutBtn');
    if (headerLogoutBtn) headerLogoutBtn.addEventListener('click', handleLogout);
    if (sidebarLogoutBtn) sidebarLogoutBtn.addEventListener('click', handleLogout);

    const dateEl = document.getElementById('welcomeCurrentDate');
    if (dateEl) {
        const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
        const now = new Date();
        const dd = String(now.getDate()).padStart(2, '0');
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const yyyy = now.getFullYear();
        dateEl.textContent = days[now.getDay()] + ' - ' + dd + '/' + mm + '/' + yyyy;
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
            goToSlide(Number(dot.getAttribute('data-slide')) || 0);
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

    const toast = document.getElementById('statusToast');

    function showToast(msg) {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(function() {
            toast.classList.remove('show');
        }, 2400);
    }

    const consultForm = document.getElementById('consultForm');
    if (consultForm) {
        consultForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast('Đã gửi thông tin tư vấn thành công!');
            e.target.reset();
        });
    }

    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast('Đăng ký nhận bản tin thành công!');
            e.target.reset();
        });
    }
});