/* ============================================================
   Андрей Яковлев — портфолио
   Фон-«нейросеть» на canvas, меню, подсветка разделов,
   появление блоков, копирование почты, кнопка наверх.
   ============================================================ */

(function () {
    'use strict';

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- год ---------- */
    var yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    /* ---------- мобильное меню ---------- */
    var toggle = document.querySelector('.menu-toggle');
    var nav = document.getElementById('nav');

    function closeNav() {
        if (!nav || !toggle) return;
        nav.classList.remove('is-open');
        toggle.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
    }

    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            var open = nav.classList.toggle('is-open');
            toggle.classList.toggle('is-open', open);
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });

        nav.addEventListener('click', function (event) {
            if (event.target && event.target.closest('a')) closeNav();
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') closeNav();
        });
    }

    /* ---------- подсветка активного раздела ---------- */
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
    var sections = [];

    navLinks.forEach(function (link) {
        var id = link.getAttribute('href');
        var target = id && id.length > 1 ? document.querySelector(id) : null;
        if (target) {
            sections.push({ link: link, el: target });
            link.addEventListener('click', function () {
                navLinks.forEach(function (l) { l.classList.remove('is-active'); });
                link.classList.add('is-active');
            });
        }
    });

    if (sections.length) {
        if ('IntersectionObserver' in window) {
            var spy = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    sections.forEach(function (item) {
                        item.link.classList.toggle('is-active', item.el === entry.target);
                    });
                });
            }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

            sections.forEach(function (item) { spy.observe(item.el); });
        }

        window.addEventListener('scroll', function () {
            if (window.scrollY < 240) {
                navLinks.forEach(function (l) { l.classList.remove('is-active'); });
            }
        }, { passive: true });
    }

    /* ---------- появление блоков ---------- */
    var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

    if (revealEls.length) {
        if ('IntersectionObserver' in window && !reduceMotion) {
            var revealObserver = new IntersectionObserver(function (entries, observer) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                });
            }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

            revealEls.forEach(function (el) { revealObserver.observe(el); });

            // блоки, которые уже в кадре
            window.setTimeout(function () {
                revealEls.forEach(function (el) {
                    var rect = el.getBoundingClientRect();
                    if (rect.top < window.innerHeight * 0.92) {
                        el.classList.add('is-visible');
                    }
                });
            }, 60);
        } else {
            revealEls.forEach(function (el) { el.classList.add('is-visible'); });
        }
    }

    /* ---------- копирование почты ---------- */
    document.querySelectorAll('.copy-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var text = btn.getAttribute('data-copy') || '';
            var old = btn.textContent;

            var done = function () {
                btn.textContent = '[ скопировано ✓ ]';
                window.setTimeout(function () { btn.textContent = old; }, 1600);
            };

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(done).catch(function () {});
                return;
            }

            var field = document.createElement('textarea');
            field.value = text;
            field.style.position = 'fixed';
            field.style.opacity = '0';
            document.body.appendChild(field);
            field.select();
            try { document.execCommand('copy'); done(); } catch (err) { /* ignore */ }
            document.body.removeChild(field);
        });
    });

    /* ---------- кнопка наверх ---------- */
    var toTop = document.getElementById('toTop');
    if (toTop) {
        toTop.addEventListener('click', function (event) {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        });
    }

    /* ---------- фон: нейросеть ---------- */
    var canvas = document.getElementById('neural');

    if (canvas && canvas.getContext) {
        var ctx = canvas.getContext('2d');
        var width = 0;
        var height = 0;
        var nodes = [];
        var dpr = 1;
        var rafId = null;
        var mouse = { x: -9999, y: -9999, active: false };

        var LINK_DIST = 138;
        var MOUSE_DIST = 190;
        var ACCENT = '198, 242, 78';

        function nodeCount(w, h) {
            var base = Math.round((w * h) / 17000);
            return Math.max(26, Math.min(118, base));
        }

        function makeNode(w, h) {
            return {
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.42,
                vy: (Math.random() - 0.5) * 0.42,
                r: 0.9 + Math.random() * 1.3,
                warm: Math.random() < 0.18
            };
        }

        function resize() {
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = canvas.clientWidth || window.innerWidth;
            height = canvas.clientHeight || window.innerHeight;

            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            var target = nodeCount(width, height);
            nodes = [];

            for (var i = 0; i < target; i++) {
                nodes.push(makeNode(width, height));
            }

            if (reduceMotion) draw(false);
        }

        function draw(withMouse) {
            ctx.clearRect(0, 0, width, height);

            var i, j, a, b, dx, dy, dist, alpha;

            for (i = 0; i < nodes.length; i++) {
                a = nodes[i];

                for (j = i + 1; j < nodes.length; j++) {
                    b = nodes[j];
                    dx = a.x - b.x;
                    dy = a.y - b.y;
                    dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist > LINK_DIST) continue;

                    alpha = (1 - dist / LINK_DIST) * 0.26;
                    ctx.strokeStyle = 'rgba(237, 237, 237, ' + alpha.toFixed(3) + ')';
                    ctx.lineWidth = 0.6;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }

                if (withMouse && mouse.active) {
                    dx = a.x - mouse.x;
                    dy = a.y - mouse.y;
                    dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < MOUSE_DIST) {
                        alpha = (1 - dist / MOUSE_DIST) * 0.55;
                        ctx.strokeStyle = 'rgba(' + ACCENT + ', ' + alpha.toFixed(3) + ')';
                        ctx.lineWidth = 0.7;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.stroke();
                    }
                }
            }

            for (i = 0; i < nodes.length; i++) {
                a = nodes[i];
                ctx.beginPath();
                ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
                ctx.fillStyle = a.warm
                    ? 'rgba(' + ACCENT + ', 0.75)'
                    : 'rgba(237, 237, 237, 0.55)';
                ctx.fill();
            }
        }

        function step() {
            var i, a, dx, dy, dist, force, push;

            for (i = 0; i < nodes.length; i++) {
                a = nodes[i];

                if (mouse.active) {
                    dx = a.x - mouse.x;
                    dy = a.y - mouse.y;
                    dist = Math.sqrt(dx * dx + dy * dy) || 1;

                    if (dist < 110) {
                        push = (110 - dist) / 110;
                        a.vx += (dx / dist) * push * 0.35;
                        a.vy += (dy / dist) * push * 0.35;
                    }
                }

                // мягкое ограничение скорости
                force = Math.sqrt(a.vx * a.vx + a.vy * a.vy);
                if (force > 0.75) {
                    a.vx = (a.vx / force) * 0.75;
                    a.vy = (a.vy / force) * 0.75;
                }

                a.x += a.vx;
                a.y += a.vy;

                if (a.x < -20) a.x = width + 20;
                if (a.x > width + 20) a.x = -20;
                if (a.y < -20) a.y = height + 20;
                if (a.y > height + 20) a.y = -20;
            }

            draw(true);
            rafId = window.requestAnimationFrame(step);
        }

        function start() {
            if (rafId !== null) return;
            rafId = window.requestAnimationFrame(step);
        }

        function stop() {
            if (rafId === null) return;
            window.cancelAnimationFrame(rafId);
            rafId = null;
        }

        window.addEventListener('mousemove', function (event) {
            mouse.x = event.clientX;
            mouse.y = event.clientY;
            mouse.active = true;
        }, { passive: true });

        window.addEventListener('mouseleave', function () {
            mouse.active = false;
            mouse.x = -9999;
            mouse.y = -9999;
        });

        window.addEventListener('touchmove', function (event) {
            if (!event.touches || !event.touches.length) return;
            mouse.x = event.touches[0].clientX;
            mouse.y = event.touches[0].clientY;
            mouse.active = true;
        }, { passive: true });

        window.addEventListener('touchend', function () {
            mouse.active = false;
        });

        var resizeTimer = null;
        window.addEventListener('resize', function () {
            window.clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(resize, 180);
        });

        document.addEventListener('visibilitychange', function () {
            if (document.hidden) {
                stop();
            } else if (!reduceMotion) {
                start();
            }
        });

        resize();

        if (reduceMotion) {
            draw(false);
        } else {
            start();
        }
    }
})();
