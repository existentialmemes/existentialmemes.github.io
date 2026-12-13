/* ============================================================
   BASE.JS — общая логика для всех страниц
   ============================================================ */
(function () {
    /* ===== FADE-IN ===== */
    var items = document.querySelectorAll('.fade-item:not(.visible)');
    if (items.length) {
        if ('IntersectionObserver' in window) {
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.15, rootMargin: '0px 0px -30px 0px' });
            items.forEach(function (el) { observer.observe(el); });
        } else {
            items.forEach(function (el) { el.classList.add('visible'); });
        }
    }

    /* ===== КНОПКА НАВЕРХ (если есть на странице) ===== */
    var btn = document.getElementById('toTop');
    if (btn) {
        var onScroll = function () {
            if (window.scrollY > 300) btn.classList.add('show');
            else btn.classList.remove('show');
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        btn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
})();