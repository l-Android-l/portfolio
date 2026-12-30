/* ============================================================
   Андрей Яковлев — портфолио
   Фон-«нейросеть» на canvas, меню, подсветка разделов,
   появление блоков, копирование почты, кнопка наверх.
   ============================================================ */

(function () {
    'use strict';

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- тема ---------- */
    var rootEl = document.documentElement;
    var themeBtn = document.getElementById('themeToggle');
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    var currentTheme = rootEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark';

    function paintTheme(theme) {
        rootEl.setAttribute('data-theme', theme);

        if (themeBtn) {
            var light = theme === 'light';
            themeBtn.textContent = light ? '[ dark ]' : '[ light ]';
            themeBtn.setAttribute('aria-label', isEn()
                ? (light ? 'Switch to dark theme' : 'Switch to light theme')
                : (light ? 'Включить тёмную тему' : 'Включить светлую тему'));
            themeBtn.setAttribute('aria-pressed', light ? 'true' : 'false');
        }

        if (themeMeta) {
            themeMeta.setAttribute('content', theme === 'light' ? '#f4f4ef' : '#050505');
        }

        document.dispatchEvent(new CustomEvent('themechange', { detail: theme }));
    }

    paintTheme(currentTheme);

    if (themeBtn) {
        themeBtn.addEventListener('click', function () {
            currentTheme = currentTheme === 'light' ? 'dark' : 'light';
            paintTheme(currentTheme);
            try { localStorage.setItem('theme', currentTheme); } catch (err) { /* ignore */ }
        });
    }

    /* ---------- язык ---------- */
    var I18N = {
        en: {
            'page.title': 'Andrey Yakovlev — C#/.NET and Python',
            'page.desc': 'Andrey Yakovlev portfolio: C#, WPF, Entity Framework, MS SQL Server, Python. Hotel information system v2.0.3 with bookings, PDF/Excel reports, action log, collapsible icon sidebar, custom calendar, staff avatars and comments; electronics store v2.0.0 on WPF + ADO.NET with catalog, orders and PDF/Excel export; Dobot Magician internship.',
            'page.ogTitle': 'Andrey Yakovlev — C#/.NET and Python',
            'page.ogDesc': 'Junior developer from Chelyabinsk. Desktop applications, SQL, Python automation.',

            'skip': 'Skip to content',
            'logo.aria': 'Andrey Yakovlev — home',
            'nav.label': 'Sections',
            'nav.menu': 'Menu',
            'nav.about': '/ about',
            'nav.education': '/ education',
            'nav.projects': '/ projects',
            'nav.skills': '/ skills',
            'nav.contact': '/ contacts',

            'hero.place': 'Chelyabinsk, en',
            'hero.first': 'Andrey',
            'hero.last': 'Yakovlev',
            'hero.role': 'junior c#/.net and python developer',
            'hero.text': 'Graduate of the Chelyabinsk Energy College. I build desktop applications in C#, automate tasks with Python and PowerShell, and know my way around databases and networks. Looking for a first job — ready to learn, read other people\'s code and finish what I start.',
            'hero.btnProjects': '[ view projects ]',
            'hero.btnWrite': '[ get in touch ]',
            'hero.status': 'open to offers',
            'hero.terminalLabel': 'Quick summary',
            'hero.terminal': '<span class="t-dim">$</span> whoami\nandrey yakovlev\n<span class="t-dim">$</span> stack\nc# · wpf · ef · sql server\npython · powershell · git\n<span class="t-dim">$</span> status\n<span class="t-accent">[+]</span> open to junior positions\n<span class="t-dim">$</span> <span class="cursor">_</span>',
            'hero.note': 'Chelyabinsk Energy College · 09.02.07 · diploma 2026 · remote / hybrid',
            'ticker.qa': 'testing',

            'about.head': 'About',
            'about.lead': 'My name is Andrey. In June 2026 I defended my diploma at the Chelyabinsk Energy College named after S.M. Kirov, majoring in Information Systems and Programming.',
            'about.p1': 'The diploma project is an internal hotel system: bookings and check-in/check-out, guests, room stock with prices, maintenance, storage, staff with roles, an action log, PDF/Excel reports and backup. C#, WPF, Entity Framework, MS SQL Server.',
            'about.p2': 'During my internship at SUSU I wrote a Python program for two Dobot Magician arms: COM port reset, synchronous movement, force and displacement measurement, timestamped logging. At home I automate my network and browser with Python and PowerShell scripts.',
            'about.last': 'I like getting things to a working state: the database deploys, the application starts, and the README contains a short guide that actually works.',
            'about.f1t': 'now',
            'about.f1d': 'diploma defended, looking for a first junior role',
            'about.f2t': 'core',
            'about.f2d': 'C#, WPF, Entity Framework, MS SQL Server',
            'about.f3t': 'also',
            'about.f3d': 'Python, PowerShell, HTML/CSS, networking',
            'about.f4t': 'studies',
            'about.f4d': 'Chelyabinsk Energy College, 09.02.07, diploma 2026',
            'about.f5t': 'internship',
            'about.f5d': 'SUSU: controlling Dobot Magician over a COM port',
            'about.f6t': 'repositories',
            'about.f6d': '10 public: code, reports, documentation',

            'edu.head': 'Education',
            'edu.lead': 'Chelyabinsk Energy College named after S.M. Kirov, major 09.02.07 Information Systems and Programming. Diploma defended in June 2026.',
            'edu.p1': 'Coursework: the Hotel information system (MDK.03.01), the Online store (MDK.03.02) and industry economics. The diploma project is the same hotel: C#, WPF, Entity Framework, MS SQL Server.',
            'edu.last': 'Additionally, a Home Master: electrical installation certificate, 40 academic hours, 2023.',
            'edu.f1t': 'qualification',
            'edu.f1d': 'information systems specialist',
            'edu.f2t': 'diploma',
            'edu.f2d': 'secondary vocational education, 2022–2026',
            'edu.f3t': 'thesis',
            'edu.f3d': 'Development of the Hotel information system',
            'edu.f4t': 'certificate',
            'edu.f4d': 'Home Master: electrical installation, 40 h',

            'work.head': 'Projects',
            'work.sub': 'Source code, explanatory notes and reports are public on GitHub.',

            'p1.title': 'Hotel Information System',
            'p1.badge': 'diploma · v2.0.3',
            'p1.desc': 'Staff application for a hotel: KPI dashboard, bookings with price calculation, date-overlap checks and comments, check-in, check-out and cancellation, guests with comments, rooms with prices and automatic statuses, maintenance, storage, staff with avatars, reference lists, an action log, PDF and Excel reports, backup, roles, a collapsible icon sidebar, a custom calendar and two themes.',
            'p1.l1': 'WPF + .NET Framework 4.7.2, Entity Framework (Database First), PdfSharp',
            'p1.l2': 'Bookings and check-in, guests, 5 roles, action log, DB backup',
            'p1.l3': 'PDF and Excel reports, collapsible sidebar, staff avatars and comments, light/dark themes, DB script and thesis',
            'p1.link': '[ code and docs ↗ ]',
            'p1.demo': '[ download demo v2.0.3 ↓ ]',
            'p1.alt': 'Dashboard of the Hotel information system v2.0.3',
            'p1.caption': 'dashboard v2.0.3 / light theme',

            'p2.title': 'Electronics Store',
            'p2.badge': 'coursework · v2.0.0',
            'p2.desc': 'Desktop information system for an electronics store: catalog with real product photos, product card with reviews, cart and orders with statuses and stock return, customers, staff with roles, reference lists, a report with a chart and CSV / Excel / PDF export, an action log, backup, and dark / light themes.',
            'p2.l2': 'Catalog with product photos, cart and orders with statuses, reviews, roles',
            'p2.l3': 'Report with a chart and CSV / Excel / PDF export, action log, backup, two themes, DB script',
            'p2.link': '[ open repository ↗ ]',
            'p2.demo': '[ download demo v2.0.0 ↓ ]',
            'p2.alt': 'Dashboard of the Electronics Store information system v2.0.0',
            'p2.caption': 'dashboard v2.0.0 / dark theme',

            'p3.title': 'Dobot Magician: two robotic arms',
            'p3.badge': 'internship · SUSU',
            'p3.desc': 'A program for synchronous control of two robots over a COM port: hardware port reset, coordinate movement with X-axis protection, force and displacement logging, safe shutdown.',
            'p3.l1': 'Source code in <code>code/</code>: stretching, port reset, gripper simulation',
            'p3.l2': 'Reports on pre-diploma and industrial internships, diary',
            'p3.link': '[ code and reports ↗ ]',

            'p4.title': 'Vivaldi UI mod',
            'p4.badge': 'personal project',
            'p4.stack': 'javascript · powershell · dom · auto-update',
            'p4.desc': 'Fixes for panel auto-hide, fresh tab thumbnails, following the active monitor in fullscreen video. Installer, auto-update and diagnostics.',
            'p4.l1': 'JS mod with a config and a PowerShell installer',
            'p4.l2': 'Detailed README and INSTALL files',
            'p4.link': '[ open repository ↗ ]',

            'p5.title': 'Home network and routing',
            'p5.badge': 'personal automation',
            'p5.desc': 'Scripts for the ASUS RT-AX1500 router and Windows: split routing for RU traffic, Steam through the tunnel, Proxifier setup, DNS, speed tests and emergency internet recovery.',
            'p5.l1': 'Working with xray configs, proxy rules and network profiles',
            'p5.link': '[ open repository ↗ ]',

            'p6.title': 'WorldBox: FPS drop investigation',
            'p6.badge': 'research',
            'p6.stack': 'powershell · log analysis · profiling',
            'p6.desc': 'A series of experiments with settings profiles and mods for WorldBox 0.51.2. Found the culprit in LOOPBOX Harmony patches, built reproducible profiles and a report with an experiment table.',
            'p6.l1': 'FPS 6 → 16–17, RAM usage 14 → 9.5 GB',
            'p6.l2': 'A/B/off profiles and a settings script',
            'p6.link': '[ report and scripts ↗ ]',

            'work.more': 'more on github: <a href="https://github.com/l-Android-l/hotel-coursework" target="_blank" rel="noopener">hotel coursework</a>, <a href="https://github.com/l-Android-l/online-store-coursework" target="_blank" rel="noopener">online store coursework</a>, <a href="https://github.com/l-Android-l/economics-coursework" target="_blank" rel="noopener">economics</a>, <a href="https://github.com/l-Android-l/portfolio" target="_blank" rel="noopener">site source</a> and <a href="https://github.com/l-Android-l?tab=repositories" target="_blank" rel="noopener">all repositories</a>.',

            'skills.head': 'Skills',
            'skills.languages': 'languages',
            'skills.apps': 'applications',
            'skills.data': 'data',
            'skills.tools': 'tools',
            'skills.er': 'ER diagrams',
            'skills.qa': 'testing / QA',

            'contact.head': 'Contacts',
            'contact.lead': 'Open to junior C#/.NET and Python positions, internships and test assignments.',
            'contact.write': '[ send an email ]',
            'contact.copy': '[ copy ]',
            'contact.cityLabel': 'city',
            'contact.city': 'Chelyabinsk, Russia',
            'contact.formatLabel': 'format',
            'contact.format': 'remote / hybrid / office',
            'contact.eduLabel': 'education',
            'contact.edu': 'Chelyabinsk Energy College · diploma 2026',

            'footer.name': 'Andrey Yakovlev',
            'footer.top': '[ back to top ↑ ]'
        }
    };

    var langBtn = document.getElementById('langToggle');
    var metaDesc = document.querySelector('meta[name="description"]');
    var metaOgTitle = document.querySelector('meta[property="og:title"]');
    var metaOgDesc = document.querySelector('meta[property="og:description"]');
    var metaOrig = {
        title: document.title,
        desc: metaDesc ? metaDesc.getAttribute('content') : '',
        ogTitle: metaOgTitle ? metaOgTitle.getAttribute('content') : '',
        ogDesc: metaOgDesc ? metaOgDesc.getAttribute('content') : ''
    };

    function isEn() {
        return rootEl.getAttribute('lang') === 'en';
    }

    function paintLangButton(lang) {
        if (!langBtn) return;
        var en = lang === 'en';
        langBtn.textContent = en ? '[ ru ]' : '[ en ]';
        langBtn.setAttribute('aria-label', en ? 'Переключить на русский' : 'Switch to English');
    }

    function applyLang(lang) {
        var en = lang === 'en';
        rootEl.setAttribute('lang', en ? 'en' : 'ru');

        var nodes = document.querySelectorAll('[data-i18n]');
        Array.prototype.forEach.call(nodes, function (el) {
            if (!el.hasAttribute('data-ru')) el.setAttribute('data-ru', el.innerHTML);
            if (en) {
                var value = I18N.en[el.getAttribute('data-i18n')];
                if (typeof value === 'string') el.innerHTML = value;
            } else {
                el.innerHTML = el.getAttribute('data-ru');
            }
        });

        Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-aria]'), function (el) {
            if (!el.hasAttribute('data-ru-aria')) el.setAttribute('data-ru-aria', el.getAttribute('aria-label') || '');
            var key = el.getAttribute('data-i18n-aria');
            el.setAttribute('aria-label', en && I18N.en[key] ? I18N.en[key] : el.getAttribute('data-ru-aria'));
        });

        Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-alt]'), function (el) {
            if (!el.hasAttribute('data-ru-alt')) el.setAttribute('data-ru-alt', el.getAttribute('alt') || '');
            var key = el.getAttribute('data-i18n-alt');
            el.setAttribute('alt', en && I18N.en[key] ? I18N.en[key] : el.getAttribute('data-ru-alt'));
        });

        document.title = en ? I18N.en['page.title'] : metaOrig.title;
        if (metaDesc) metaDesc.setAttribute('content', en ? I18N.en['page.desc'] : metaOrig.desc);
        if (metaOgTitle) metaOgTitle.setAttribute('content', en ? I18N.en['page.ogTitle'] : metaOrig.ogTitle);
        if (metaOgDesc) metaOgDesc.setAttribute('content', en ? I18N.en['page.ogDesc'] : metaOrig.ogDesc);

        paintLangButton(lang);
        paintTheme(currentTheme);
        document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
    }

    var startLang = rootEl.getAttribute('lang') === 'en' ? 'en' : 'ru';
    if (startLang === 'en') {
        applyLang('en');
    } else {
        paintLangButton('ru');
    }

    if (langBtn) {
        langBtn.addEventListener('click', function () {
            var next = isEn() ? 'ru' : 'en';
            applyLang(next);
            try { localStorage.setItem('lang', next); } catch (err) { /* ignore */ }
        });
    }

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
                btn.textContent = isEn() ? '[ copied ✓ ]' : '[ скопировано ✓ ]';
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

    /* ---------- бегущая строка ---------- */
    var tickerTrack = document.querySelector('.ticker-track');

    if (tickerTrack && !reduceMotion) {
        var tickerOffset = 0;
        var tickerHalf = 0;
        var tickerLast = 0;
        var tickerRaf = null;
        var TICKER_SPEED = 42;

        tickerTrack.style.animation = 'none';

        function measureTicker() {
            tickerHalf = tickerTrack.scrollWidth / 2;
        }

        function moveTicker(time) {
            if (!tickerLast) tickerLast = time;
            var delta = Math.min(time - tickerLast, 64) / 1000;
            tickerLast = time;

            if (tickerHalf > 0) {
                tickerOffset -= TICKER_SPEED * delta;
                if (-tickerOffset >= tickerHalf) tickerOffset += tickerHalf;
                tickerTrack.style.transform = 'translate3d(' + tickerOffset.toFixed(2) + 'px, 0, 0)';
            }

            tickerRaf = window.requestAnimationFrame(moveTicker);
        }

        function startTicker() {
            if (tickerRaf !== null) return;
            tickerLast = 0;
            tickerRaf = window.requestAnimationFrame(moveTicker);
        }

        function stopTicker() {
            if (tickerRaf === null) return;
            window.cancelAnimationFrame(tickerRaf);
            tickerRaf = null;
        }

        measureTicker();
        startTicker();

        window.addEventListener('load', measureTicker);
        window.addEventListener('resize', function () {
            window.setTimeout(measureTicker, 200);
        });

        document.addEventListener('langchange', measureTicker);

        document.addEventListener('visibilitychange', function () {
            if (document.hidden) {
                stopTicker();
            } else {
                startTicker();
            }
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
        var colors = { accent: '115, 103, 240', ink: '237, 237, 237' };

        function hexToRgb(hex) {
            var value = String(hex || '').replace('#', '');
            if (value.length === 3) {
                value = value[0] + value[0] + value[1] + value[1] + value[2] + value[2];
            }
            if (!/^[0-9a-f]{6}$/i.test(value)) return null;
            return parseInt(value.slice(0, 2), 16) + ', ' +
                parseInt(value.slice(2, 4), 16) + ', ' +
                parseInt(value.slice(4, 6), 16);
        }

        function readColors() {
            var styles = window.getComputedStyle(rootEl);
            var accent = hexToRgb(styles.getPropertyValue('--accent').trim());
            var ink = hexToRgb(styles.getPropertyValue('--ink').trim());
            if (accent) colors.accent = accent;
            if (ink) colors.ink = ink;
        }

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
                    ctx.strokeStyle = 'rgba(' + colors.ink + ', ' + alpha.toFixed(3) + ')';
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
                        ctx.strokeStyle = 'rgba(' + colors.accent + ', ' + alpha.toFixed(3) + ')';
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
                    ? 'rgba(' + colors.accent + ', 0.8)'
                    : 'rgba(' + colors.ink + ', 0.55)';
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

        readColors();

        document.addEventListener('themechange', function () {
            readColors();
            if (reduceMotion) draw(false);
        });

        resize();

        if (reduceMotion) {
            draw(false);
        } else {
            start();
        }
    }
})();
