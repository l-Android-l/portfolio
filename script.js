(function () {
    'use strict';

    // Animations are enabled only when JS is running
    document.documentElement.classList.add('js');

    // Year in footer
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // Theme toggle (persisted in localStorage)
    var root = document.documentElement;
    var themeBtn = document.getElementById('themeToggle');
    try {
        var saved = localStorage.getItem('portfolio-theme');
        if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
    } catch (e) { /* localStorage unavailable */ }

    function toggleTheme() {
        var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('portfolio-theme', next); } catch (e) { /* ignore */ }
    }
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    // Mobile navigation
    var navToggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('nav');
    if (navToggle && nav) {
        navToggle.addEventListener('click', function () {
            var open = nav.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        nav.addEventListener('click', function (e) {
            if (e.target.tagName === 'A') {
                nav.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Reveal on scroll
    var revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealEls.length) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach(function (el, i) {
            el.style.transitionDelay = Math.min(i % 4, 3) * 60 + 'ms';
            io.observe(el);
        });
    } else {
        revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }

    // Active nav link based on scroll position
    var sections = ['about', 'skills', 'projects', 'contact']
        .map(function (id) { return document.getElementById(id); })
        .filter(Boolean);
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
    if ('IntersectionObserver' in window && sections.length && navLinks.length) {
        var setActive = function (id) {
            navLinks.forEach(function (a) {
                a.classList.toggle('active', a.getAttribute('href') === '#' + id);
            });
        };
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) setActive(entry.target.id);
            });
        }, { rootMargin: '-35% 0px -55% 0px' });
        sections.forEach(function (s) { spy.observe(s); });
    }

    // Copy email button
    document.querySelectorAll('.copy-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var text = btn.getAttribute('data-copy') || '';
            var done = function () {
                var old = btn.textContent;
                btn.textContent = 'Скопировано ✓';
                setTimeout(function () { btn.textContent = old; }, 1600);
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(done).catch(function () {});
            } else {
                var ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
                document.body.removeChild(ta);
            }
        });
    });

    // Back to top
    var toTop = document.getElementById('toTop');
    if (toTop) {
        toTop.addEventListener('click', function (event) {
            event.preventDefault();
            var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
        });
    }
})();
