/* ==========================================================================
   LAHARI SADIMALA — PORTFOLIO INTERACTIONS (script.js)
   ========================================================================== */
'use strict';

document.addEventListener('DOMContentLoaded', () => {

    /* ──────────────────────────────────────────────────────────────────
       1. ANIMATED PRELOADER
    ─────────────────────────────────────────────────────────────────── */
    const preloader   = document.getElementById('preloader');
    const loaderBar   = document.getElementById('loader-bar');
    const loaderPerc  = document.getElementById('loader-perc');

    let progress = 0;
    const progressLoop = setInterval(() => {
        progress += Math.floor(Math.random() * 14) + 6;
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressLoop);
            setTimeout(() => {
                preloader.classList.add('fade-out');
                triggerScrollReveals();
                animateSkillCapsules();
            }, 500);
        }
        loaderBar.style.width = progress + '%';
        loaderPerc.textContent = progress + '%';
    }, 55);


    /* ──────────────────────────────────────────────────────────────────
       2. MOUSE GLOW BACKLIGHT FOLLOW
    ─────────────────────────────────────────────────────────────────── */
    const mouseGlow = document.getElementById('mouse-glow');
    let gX = 0, gY = 0, curGX = 0, curGY = 0;

    window.addEventListener('mousemove', e => { gX = e.clientX; gY = e.clientY; });

    (function animateGlow() {
        curGX += (gX - curGX) * 0.06;
        curGY += (gY - curGY) * 0.06;
        mouseGlow.style.left = curGX + 'px';
        mouseGlow.style.top  = curGY + 'px';
        requestAnimationFrame(animateGlow);
    })();


    /* ──────────────────────────────────────────────────────────────────
       3. CUSTOM CURSOR — LERP TRAILING OUTLINE
    ─────────────────────────────────────────────────────────────────── */
    const cursorDot     = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');
    let mx = 0, my = 0, ox = 0, oy = 0;

    window.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        cursorDot.style.left = mx + 'px';
        cursorDot.style.top  = my + 'px';
    });

    (function lerpOutline() {
        ox += (mx - ox) * 0.14;
        oy += (my - oy) * 0.14;
        cursorOutline.style.left = ox + 'px';
        cursorOutline.style.top  = oy + 'px';
        requestAnimationFrame(lerpOutline);
    })();

    document.querySelectorAll('a, button, .explore-card, .photo-showcase-card, .inspiration-tag, .bento-card, .skill-capsule, .timeline-achievement-card').forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });


    /* ──────────────────────────────────────────────────────────────────
       4. MAGNETIC BUTTON PULL PHYSICS
    ─────────────────────────────────────────────────────────────────── */
    document.querySelectorAll('.magnetic').forEach(el => {
        el.addEventListener('mousemove', e => {
            const r = el.getBoundingClientRect();
            const x = e.clientX - r.left - r.width  / 2;
            const y = e.clientY - r.top  - r.height / 2;
            el.style.transform = `translate(${x * 0.32}px, ${y * 0.32}px)`;
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'translate(0,0)';
        });
    });


    /* ──────────────────────────────────────────────────────────────────
       5. 3D HOVER TILT ON CARDS
    ─────────────────────────────────────────────────────────────────── */
    document.querySelectorAll('.tilt-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            const x = e.clientX - r.left;
            const y = e.clientY - r.top;
            const rX = ((r.height / 2 - y) / (r.height / 2)) * 9;
            const rY = ((x - r.width  / 2) / (r.width  / 2)) * 9;
            card.style.transform = `perspective(900px) rotateX(${rX}deg) rotateY(${rY}deg) translateY(-6px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateY(0)';
        });
    });


    /* ──────────────────────────────────────────────────────────────────
       6. SCROLL PROGRESS BAR
    ─────────────────────────────────────────────────────────────────── */
    const scrollBar = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const docH    = document.documentElement.scrollHeight - window.innerHeight;
        const pct     = docH > 0 ? (window.scrollY / docH) * 100 : 0;
        scrollBar.style.width = pct + '%';

        // Show / hide back-to-top
        const btn = document.getElementById('back-to-top');
        if (btn) {
            if (window.scrollY > 500) {
                btn.style.opacity   = '1';
                btn.style.transform = 'translateY(0) scale(1)';
            } else {
                btn.style.opacity   = '0';
                btn.style.transform = 'translateY(16px) scale(0.85)';
            }
        }
    });

    /* Back to top */
    const backBtn = document.getElementById('back-to-top');
    if (backBtn) backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));


    /* ──────────────────────────────────────────────────────────────────
       7. AMBIENT BLOB PARALLAX ON MOUSE MOVE
    ─────────────────────────────────────────────────────────────────── */
    const b1 = document.getElementById('blob-1');
    const b2 = document.getElementById('blob-2');
    const b3 = document.getElementById('blob-3');

    window.addEventListener('mousemove', e => {
        const fx = e.clientX / window.innerWidth  - 0.5;
        const fy = e.clientY / window.innerHeight - 0.5;
        if (b1) b1.style.transform = `translate(${fx * 90}px, ${fy * 90}px)`;
        if (b2) b2.style.transform = `translate(${fx * -70}px, ${fy * -70}px)`;
        if (b3) b3.style.transform = `translate(${fx * 50}px, ${fy * 50}px)`;
    });


    /* ──────────────────────────────────────────────────────────────────
       8. SPA PAGE SWITCHER WITH CURTAIN TRANSITIONS
    ─────────────────────────────────────────────────────────────────── */
    const pageViews     = document.querySelectorAll('.page-view');
    const navLinksAll   = document.querySelectorAll('.nav-link, .mobile-nav-link, .nav-trigger, .footer-nav-link');
    const curtain       = document.getElementById('transition-curtain');
    const mobileOverlay = document.querySelector('.mobile-nav-overlay');
    const mobileToggle  = document.querySelector('.mobile-nav-toggle');

    function switchPage(targetId) {
        if (!document.getElementById(targetId)) return;

        curtain.classList.remove('slide-out');
        curtain.classList.add('slide-in');

        setTimeout(() => {
            pageViews.forEach(v => v.classList.remove('active'));
            const target = document.getElementById(targetId);
            target.classList.add('active');
            window.scrollTo({ top: 0 });

            // Update nav link highlights
            document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(l => {
                l.classList.toggle('active', l.getAttribute('data-page') === targetId);
            });

            // Close mobile menu
            if (mobileOverlay) mobileOverlay.classList.remove('active');
            if (mobileToggle)  mobileToggle.classList.remove('active');

            // Slide curtain away
            curtain.classList.remove('slide-in');
            curtain.classList.add('slide-out');

            // Re-run scroll reveal for new page content
            setTimeout(() => { triggerScrollReveals(); animateCounters(); }, 400);
        }, 580);
    }

    navLinksAll.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const target = link.getAttribute('data-page') || link.getAttribute('data-target');
            if (target) switchPage(target);
        });
    });

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            mobileOverlay.classList.toggle('active');
        });
    }


    /* ──────────────────────────────────────────────────────────────────
       9. HERO NAME GRADIENT ON HOVER (character-by-character split)
    ─────────────────────────────────────────────────────────────────── */
    // Already handled via CSS :hover — enhanced via JS char wrapping
    document.querySelectorAll('.hero-name-giant span').forEach(nameEl => {
        const text = nameEl.textContent;
        nameEl.innerHTML = text.split('').map((ch, i) =>
            `<span class="char" style="display:inline-block;transition:color .05s ${i * 0.02}s,transform .05s ${i * 0.02}s">${ch === ' ' ? '&nbsp;' : ch}</span>`
        ).join('');
        nameEl.addEventListener('mouseenter', () => {
            nameEl.querySelectorAll('.char').forEach((c, i) => {
                setTimeout(() => { c.style.color = 'var(--lavender-accent)'; c.style.transform = 'translateY(-4px)'; }, i * 22);
            });
        });
        nameEl.addEventListener('mouseleave', () => {
            nameEl.querySelectorAll('.char').forEach(c => {
                c.style.color = '';
                c.style.transform = '';
            });
        });
    });


    /* ──────────────────────────────────────────────────────────────────
       10. SKILL CAPSULES — STAGGERED ENTRANCE ANIMATION
    ─────────────────────────────────────────────────────────────────── */
    function animateSkillCapsules() {
        document.querySelectorAll('.skill-capsule').forEach((cap, i) => {
            cap.style.opacity   = '0';
            cap.style.transform = 'translateY(14px) scale(0.92)';
            cap.style.transition = `opacity .55s .${i % 9}s cubic-bezier(0.16,1,0.3,1), transform .55s .${i % 9}s cubic-bezier(0.16,1,0.3,1)`;
            setTimeout(() => { cap.style.opacity = '1'; cap.style.transform = 'translateY(0) scale(1)'; }, 80 + i * 50);
        });
    }


    /* ──────────────────────────────────────────────────────────────────
       11. INTERSECTION OBSERVER — SCROLL REVEAL
    ─────────────────────────────────────────────────────────────────── */
    function triggerScrollReveals() {
        const revealEls = document.querySelectorAll(
            '.bento-card, .skills-bento-card, .project-card, .photo-showcase-card, ' +
            '.timeline-achievement-card, .timeline-vertical-item, .direction-card, ' +
            '.metric-counter, .explore-card, .achievement-card, .award-container-card'
        );

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity   = '1';
                    entry.target.style.transform = 'translateY(0) translateX(0) scale(1)';
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealEls.forEach(el => {
            el.style.opacity    = '0';
            el.style.transform  = 'translateY(36px)';
            el.style.transition = 'opacity .75s cubic-bezier(0.16,1,0.3,1), transform .75s cubic-bezier(0.16,1,0.3,1)';
            observer.observe(el);
        });

        // Slide-left helpers
        document.querySelectorAll('.reveal-slide-left, .reveal-scale').forEach(el => {
            el.style.opacity   = '0';
            el.style.transform = el.classList.contains('reveal-slide-left')
                ? 'translateX(-40px)' : 'scale(0.94) translateY(24px)';
            el.style.transition = 'opacity .75s cubic-bezier(0.16,1,0.3,1), transform .75s cubic-bezier(0.16,1,0.3,1)';
            observer.observe(el);
        });
        document.querySelectorAll('.reveal-slide-right').forEach(el => {
            el.style.opacity   = '0';
            el.style.transform = 'translateX(40px)';
            el.style.transition = 'opacity .75s cubic-bezier(0.16,1,0.3,1), transform .75s cubic-bezier(0.16,1,0.3,1)';
            observer.observe(el);
        });
    }


    /* ──────────────────────────────────────────────────────────────────
       12. ANIMATED COUNT-UP COUNTERS
    ─────────────────────────────────────────────────────────────────── */
    function animateCounters() {
        const counters = document.querySelectorAll('.counter-num');
        const io = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el     = entry.target;
                const target = parseInt(el.getAttribute('data-target'), 10);
                const dur    = 1800;
                const step   = 16;
                const inc    = target / (dur / step);
                let cur      = 0;
                obs.unobserve(el);
                const t = setInterval(() => {
                    cur += inc;
                    if (cur >= target) { cur = target; clearInterval(t); }
                    el.textContent = Math.floor(cur).toLocaleString();
                }, step);
            });
        }, { threshold: 0.5 });
        counters.forEach(c => io.observe(c));
    }
    animateCounters(); // initial run for home page


    /* ──────────────────────────────────────────────────────────────────
       13. PROJECT CASE STUDY MODALS
    ─────────────────────────────────────────────────────────────────── */
    const caseModal     = document.getElementById('case-study-modal');
    const modalCloseBtn = document.querySelector('.modal-close-btn');
    const modalBackdrop = document.querySelector('.modal-backdrop');
    const modalBody     = document.getElementById('modal-dynamic-body');

    const CASE_DATA = {
        'sakhi-case': `
            <div class="case-study-body">
                <div class="case-study-header">
                    <span class="category">Social Impact &amp; Wellness • Live on Vercel</span>
                    <h2>Sakhi</h2>
                </div>
                <div class="case-hero-svg">
                    <svg width="100%" height="240" viewBox="0 0 700 240" fill="none">
                        <rect width="700" height="240" fill="url(#sakhi-modal-g)"/>
                        <text x="50%" y="55%" text-anchor="middle" fill="#FFFFFF" font-family="'Clash Display',sans-serif" font-size="24" letter-spacing="5">SAKHI PLATFORM</text>
                        <defs>
                            <linearGradient id="sakhi-modal-g" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#C2185B"/>
                                <stop offset="100%" stop-color="#F48FB1"/>
                            </linearGradient>
                        </defs>
                    </svg>
                </div>
                <h3 class="case-section-title">Project Overview</h3>
                <p class="case-p">Sakhi is a platform designed to provide support, awareness, guidance, and accessible resources through a simple and user-friendly digital experience. The project is driven by a deep focus on user-centered design, social impact, and digital accessibility.</p>
                <h3 class="case-section-title">Core Principles</h3>
                <ul class="case-bullets">
                    <li><span>•</span> <strong>User-Centered Design:</strong> Built around the emotional and physical journey of users seeking wellness and guidance.</li>
                    <li><span>•</span> <strong>Accessibility:</strong> High-contrast themes, clear typography, and screen-reader friendly layouts.</li>
                    <li><span>•</span> <strong>Social Impact:</strong> Providing resources to empower individuals and raise awareness in local communities.</li>
                    <li><span>•</span> <strong>Clean Interface:</strong> A minimalist layout that reduces cognitive load and promotes a calm, reassuring experience.</li>
                    <li><span>•</span> <strong>Meaningful UX:</strong> Prioritizing connection and support through carefully structured content.</li>
                </ul>
                <div class="case-gallery-placeholder">
                    <div class="gallery-box"><svg width="100%" height="140"><rect width="100%" height="100%" fill="#FCE4EC"/><text x="50%" y="50%" text-anchor="middle" fill="#C2185B" font-family="sans-serif" font-size="13">Guidance Center</text></svg></div>
                    <div class="gallery-box"><svg width="100%" height="140"><rect width="100%" height="100%" fill="#F8BBD0"/><text x="50%" y="50%" text-anchor="middle" fill="#C2185B" font-family="sans-serif" font-size="13">Resources Directory</text></svg></div>
                </div>
                <a href="https://sakhi-tau-eight.vercel.app/" target="_blank" class="btn-primary" style="display:inline-flex;margin-top:16px;">Visit Live Website →</a>
            </div>
        `,
        'agro-case': `
            <div class="case-study-body">
                <div class="case-study-header">
                    <span class="category">AI & Agriculture • Live on Vercel</span>
                    <h2>AgroVision AI</h2>
                </div>
                <div class="case-hero-svg">
                    <svg width="100%" height="240" viewBox="0 0 700 240" fill="none">
                        <rect width="700" height="240" fill="url(#agro-modal-g)"/>
                        <text x="50%" y="55%" text-anchor="middle" fill="#FFFFFF" font-family="'Clash Display',sans-serif" font-size="24" letter-spacing="5">AGROVISION PLATFORM</text>
                        <defs><linearGradient id="agro-modal-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4CAF50"/><stop offset="100%" stop-color="#A5D6A7"/></linearGradient></defs>
                    </svg>
                </div>
                <h3 class="case-section-title">Platform Overview</h3>
                <p class="case-p">AgroVision AI is a full-stack intelligent agriculture platform that empowers farmers with real-time crop disease detection, weather-based recommendations, multilingual natural language support, and personalized smart farming strategies — all accessible via a clean, mobile-first interface.</p>
                <h3 class="case-section-title">Key Features</h3>
                <ul class="case-bullets">
                    <li><span>•</span> AI-powered crop disease identification from uploaded images.</li>
                    <li><span>•</span> Integrated weather API delivering location-based farming guidance.</li>
                    <li><span>•</span> Multilingual chatbot for accessibility across regional language barriers.</li>
                    <li><span>•</span> Smart recommendation engine analyzing soil type and season patterns.</li>
                </ul>
                <h3 class="case-section-title">Design & Build</h3>
                <p class="case-p">Built with a responsive UI-first approach, the interface prioritizes farmers with low digital literacy using icon-forward navigation, large tap targets, and simplified workflows.</p>
                <div class="case-gallery-placeholder">
                    <div class="gallery-box"><svg width="100%" height="140"><rect width="100%" height="100%" fill="#E8F5E9"/><text x="50%" y="50%" text-anchor="middle" fill="#4CAF50" font-family="sans-serif" font-size="13">Crop Scan UI</text></svg></div>
                    <div class="gallery-box"><svg width="100%" height="140"><rect width="100%" height="100%" fill="#F1F8E9"/><text x="50%" y="50%" text-anchor="middle" fill="#558B2F" font-family="sans-serif" font-size="13">Weather Dashboard</text></svg></div>
                </div>
                <a href="https://agro-vision-ai-indol.vercel.app/" target="_blank" class="btn-primary" style="display:inline-flex;margin-top:16px;">Visit Live Website →</a>
            </div>
        `,
        'gita-case': `
            <div class="case-study-body">
                <div class="case-study-header">
                    <span class="category">Philosophy & Web • Live on Vercel</span>
                    <h2>Daily Gita</h2>
                </div>
                <div class="case-hero-svg">
                    <svg width="100%" height="240" viewBox="0 0 700 240" fill="none">
                        <rect width="700" height="240" fill="url(#gita-modal-g)"/>
                        <text x="50%" y="55%" text-anchor="middle" fill="#FFFFFF" font-family="'Clash Display',sans-serif" font-size="24" letter-spacing="5">DAILY GITA PORTAL</text>
                        <defs><linearGradient id="gita-modal-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7C4DFF"/><stop offset="100%" stop-color="#FF8A65"/></linearGradient></defs>
                    </svg>
                </div>
                <h3 class="case-section-title">Project Overview</h3>
                <p class="case-p">Daily Gita is a modern spiritual digital experience delivering one Bhagavad Gita verse and reflection each day in a thoughtfully designed interface. The platform blends ancient Sanskrit wisdom with premium contemporary UI design.</p>
                <h3 class="case-section-title">Key Features</h3>
                <ul class="case-bullets">
                    <li><span>•</span> Daily verse delivery with Sanskrit, transliteration, and meaning.</li>
                    <li><span>•</span> Glassmorphic cards with smooth loading transitions.</li>
                    <li><span>•</span> Share functionality for daily inspiration on social media.</li>
                    <li><span>•</span> Ambient background that shifts with each chapter theme.</li>
                </ul>
                <div class="case-gallery-placeholder">
                    <div class="gallery-box"><svg width="100%" height="140"><rect width="100%" height="100%" fill="#EBE3F9"/><text x="50%" y="50%" text-anchor="middle" fill="#7C4DFF" font-family="sans-serif" font-size="13">Verse Card</text></svg></div>
                    <div class="gallery-box"><svg width="100%" height="140"><rect width="100%" height="100%" fill="#FDF2E9"/><text x="50%" y="50%" text-anchor="middle" fill="#FF7A50" font-family="sans-serif" font-size="13">Chapter View</text></svg></div>
                </div>
                <a href="https://gita-daily-chi.vercel.app/" target="_blank" class="btn-primary" style="display:inline-flex;margin-top:16px;">Visit Live Website →</a>
            </div>
        `,
        'distract-case': `
            <div class="case-study-body">
                <div class="case-study-header">
                    <span class="category">Computer Vision • Python & OpenCV</span>
                    <h2>Distraction Detection System</h2>
                </div>
                <div class="case-hero-svg">
                    <svg width="100%" height="240" viewBox="0 0 700 240" fill="none">
                        <rect width="700" height="240" fill="url(#distract-modal-g)"/>
                        <text x="50%" y="55%" text-anchor="middle" fill="#FFFFFF" font-family="'Clash Display',sans-serif" font-size="22" letter-spacing="5">ATTENTION MONITORING</text>
                        <defs><linearGradient id="distract-modal-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2196F3"/><stop offset="100%" stop-color="#64B5F6"/></linearGradient></defs>
                    </svg>
                </div>
                <h3 class="case-section-title">Project Overview</h3>
                <p class="case-p">A real-time computer vision system that monitors student focus during study sessions using facial landmark detection. When the system detects gaze deviation beyond a defined threshold, it triggers an alert notification to redirect attention.</p>
                <h3 class="case-section-title">Technology Stack</h3>
                <ul class="case-bullets">
                    <li><span>•</span> Python — core logic and alert management system.</li>
                    <li><span>•</span> OpenCV — real-time video frame capture and facial detection.</li>
                    <li><span>•</span> Dlib — facial landmark 68-point mesh estimation.</li>
                    <li><span>•</span> Eye aspect ratio (EAR) algorithm for blink and gaze tracking.</li>
                </ul>
                <h3 class="case-section-title">Key Learnings</h3>
                <p class="case-p">This project deepened my understanding of real-time frame-by-frame processing pipelines, Euclidean distance mathematics for EAR calculations, and threading patterns for non-blocking alert systems.</p>
            </div>
        `,
        'zen-case': `
            <div class="case-study-body">
                <div class="case-study-header">
                    <span class="category">UX & Productivity • Currently Under Development</span>
                    <h2>TrackZen</h2>
                </div>
                <div class="case-hero-svg">
                    <svg width="100%" height="240" viewBox="0 0 700 240" fill="none">
                        <rect width="700" height="240" fill="url(#zen-modal-g)"/>
                        <text x="50%" y="55%" text-anchor="middle" fill="#FFFFFF" font-family="'Clash Display',sans-serif" font-size="24" letter-spacing="5">TRACKZEN PLATFORM</text>
                        <defs><linearGradient id="zen-modal-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF7A50"/><stop offset="100%" stop-color="#FFA07A"/></linearGradient></defs>
                    </svg>
                </div>
                <h3 class="case-section-title">Concept</h3>
                <p class="case-p">TrackZen is a calm, focused habit tracker designed to help users build consistent routines without anxiety. Unlike other trackers, it emphasizes visual progress stories over raw numbers — making self-improvement feel rewarding rather than transactional.</p>
                <h3 class="case-section-title">Planned Features</h3>
                <ul class="case-bullets">
                    <li><span>•</span> Streak tracking with gentle celebration animations on milestones.</li>
                    <li><span>•</span> Habit categorization by cognitive, physical, and creative domains.</li>
                    <li><span>•</span> Weekly reflection journaling prompts.</li>
                    <li><span>•</span> Progress visualization through heatmap calendars.</li>
                </ul>
                <h3 class="case-section-title">Status</h3>
                <p class="case-p">Currently in active development. Working on the frontend architecture using HTML, CSS, and JavaScript with local storage persistence as the first phase.</p>
            </div>
        `,
        'geo-case': `
            <div class="case-study-body">
                <div class="case-study-header">
                    <span class="category">Hackathon Winner • Impactech 2025</span>
                    <h2>Geo Offer Prototype</h2>
                </div>
                <div class="case-hero-svg">
                    <svg width="100%" height="240" viewBox="0 0 700 240" fill="none">
                        <rect width="700" height="240" fill="url(#geo-modal-g)"/>
                        <text x="50%" y="55%" text-anchor="middle" fill="#FFFFFF" font-family="'Clash Display',sans-serif" font-size="24" letter-spacing="5">GEO OFFER SYSTEM</text>
                        <defs><linearGradient id="geo-modal-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7C4DFF"/><stop offset="100%" stop-color="#9C6FFF"/></linearGradient></defs>
                    </svg>
                </div>
                <h3 class="case-section-title">Hackathon Context</h3>
                <p class="case-p">Built during the Impactech Hackathon under the Digital Pioneers category. The challenge was to design a telecom solution that reduces customer churn through hyper-personalized offer delivery.</p>
                <h3 class="case-section-title">Solution</h3>
                <p class="case-p">Geo Offer analyzes anonymized user behavioral data (usage patterns, location zones, data consumption cycles) to intelligently match each customer with the telecom plan most likely to satisfy their specific needs — reducing irrelevant push notifications and increasing plan adoption rates.</p>
                <h3 class="case-section-title">Result</h3>
                <ul class="case-bullets">
                    <li><span>🏆</span> Won the Digital Pioneers Category at Impactech Hackathon.</li>
                    <li><span>•</span> Presented the prototype to a panel of industry judges.</li>
                    <li><span>•</span> Recognized for innovation in personalization and ethical data usage.</li>
                </ul>
            </div>
        `
    };

    function openModal(key) {
        const html = CASE_DATA[key];
        if (!html || !caseModal) return;
        modalBody.innerHTML = html;
        caseModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        if (!caseModal) return;
        caseModal.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => { if (modalBody) modalBody.innerHTML = ''; }, 500);
    }

    document.querySelectorAll('.view-case-btn').forEach(btn => {
        btn.addEventListener('click', e => { e.stopPropagation(); openModal(btn.getAttribute('data-case')); });
    });
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });


    /* ──────────────────────────────────────────────────────────────────
       14. MASONRY GALLERY CATEGORY FILTER
    ─────────────────────────────────────────────────────────────────── */
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');

            document.querySelectorAll('.photo-showcase-card').forEach(item => {
                const cats = item.getAttribute('data-category') || '';
                const show = filter === 'all' || cats.includes(filter);
                if (show) {
                    item.style.transition = 'opacity .4s, transform .4s';
                    item.style.display = 'flex';
                    setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 30);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.85)';
                    setTimeout(() => { item.style.display = 'none'; }, 400);
                }
            });
        });
    });


    /* ──────────────────────────────────────────────────────────────────
       15. LIGHTBOX VIEWER
    ─────────────────────────────────────────────────────────────────── */
    const lightbox        = document.getElementById('lightbox');
    const lightboxContent = document.getElementById('lightbox-content');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose   = document.querySelector('.lightbox-close');

    document.querySelectorAll('.photo-showcase-card, .featured-photo-frame').forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('.photo-card-img, .featured-photo-img');
            const placeholder = item.querySelector('.photo-card-placeholder, .featured-photo-placeholder');
            const cap = item.querySelector('.caption-name, .caption-text');
            if (!lightbox) return;
            lightboxContent.innerHTML = '';

            // If real photo loaded (not display: none by error fallback)
            if (img && img.style.display !== 'none') {
                const clonedImg = img.cloneNode(true);
                clonedImg.style.transform = 'none';
                lightboxContent.appendChild(clonedImg);
            } else if (placeholder) {
                // Show fallback visual styling in lightbox
                const clonedPlaceholder = placeholder.cloneNode(true);
                clonedPlaceholder.style.display = 'flex';
                clonedPlaceholder.style.position = 'relative';
                clonedPlaceholder.style.width = '100%';
                clonedPlaceholder.style.height = '340px';
                clonedPlaceholder.style.borderRadius = '18px';
                lightboxContent.appendChild(clonedPlaceholder);
            }

            lightboxCaption.textContent = cap ? cap.textContent : '';
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });


    /* ──────────────────────────────────────────────────────────────────
       16. INSPIRATION WALL — PHYSICS TAG FIELD
    ─────────────────────────────────────────────────────────────────── */
    const wall = document.getElementById('inspiration-wall');
    const tags = document.querySelectorAll('.floating-tag');

    if (wall && tags.length) {
        // Initial random scatter
        const wRect = wall.getBoundingClientRect();
        tags.forEach(tag => {
            const maxX = Math.max(0, wRect.width  - 180);
            const maxY = Math.max(0, wRect.height - 55);
            tag.style.left = Math.random() * maxX + 'px';
            tag.style.top  = Math.random() * maxY + 'px';
        });

        // Mouse-repel physics
        wall.addEventListener('mousemove', e => {
            const wr  = wall.getBoundingClientRect();
            const mwX = e.clientX - wr.left;
            const mwY = e.clientY - wr.top;

            tags.forEach(tag => {
                const tX  = parseFloat(tag.style.left) + tag.offsetWidth  / 2;
                const tY  = parseFloat(tag.style.top)  + tag.offsetHeight / 2;
                const dX  = mwX - tX;
                const dY  = mwY - tY;
                const dist = Math.sqrt(dX * dX + dY * dY);

                if (dist < 150) {
                    const force = (150 - dist) / 150;
                    const pX = (dX / dist) * force * -42;
                    const pY = (dY / dist) * force * -42;
                    tag.style.transform = `translate(${pX}px, ${pY}px) scale(1.06)`;
                } else {
                    tag.style.transform = 'translate(0,0) scale(1)';
                }
            });
        });

        wall.addEventListener('mouseleave', () => {
            tags.forEach(tag => { tag.style.transform = 'translate(0,0) scale(1)'; });
        });
    }


    /* ──────────────────────────────────────────────────────────────────
       17. EASTER EGG — TRIGGERED BY 5 INSPIRATION TAG CLICKS
    ─────────────────────────────────────────────────────────────────── */
    const easterModal    = document.getElementById('easter-modal');
    const closeEasterBtn = document.getElementById('close-easter');
    const easterBackdrop = document.getElementById('easter-backdrop');
    const connectBtn     = document.getElementById('open-connect');
    let eggCount = 0;

    tags.forEach(tag => {
        tag.addEventListener('click', () => {
            eggCount++;
            tag.style.animation = 'none';
            setTimeout(() => { tag.style.animation = ''; }, 400);
            if (eggCount >= 5) {
                easterModal.classList.add('active');
                document.body.style.overflow = 'hidden';
                eggCount = 0;
            }
        });
    });

    if (connectBtn) {
        connectBtn.addEventListener('click', () => {
            easterModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    function closeEaster() {
        easterModal.classList.remove('active');
        document.body.style.overflow = '';
    }
    if (closeEasterBtn) closeEasterBtn.addEventListener('click', closeEaster);
    if (easterBackdrop) easterBackdrop.addEventListener('click', closeEaster);


    /* ──────────────────────────────────────────────────────────────────
       18. QUOTE SECTION — CHARACTER-BY-CHARACTER REVEAL ON SCROLL
    ─────────────────────────────────────────────────────────────────── */
    const quoteEl = document.querySelector('.quote-giant-text');
    if (quoteEl) {
        const quoteObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    quoteEl.style.opacity   = '1';
                    quoteEl.style.transform = 'scale(1) translateY(0)';
                    quoteObserver.unobserve(quoteEl);
                }
            });
        }, { threshold: 0.3 });
        quoteEl.style.opacity   = '0';
        quoteEl.style.transform = 'scale(0.96) translateY(24px)';
        quoteEl.style.transition = 'opacity 1.1s cubic-bezier(0.16,1,0.3,1), transform 1.1s cubic-bezier(0.16,1,0.3,1)';
        quoteObserver.observe(quoteEl);
    }


    /* ──────────────────────────────────────────────────────────────────
       19. HERO SUBTITLE CHARACTER-BY-CHARACTER ENTRANCE
    ─────────────────────────────────────────────────────────────────── */
    const subtitle = document.querySelector('.hero-subtitle-refined');
    if (subtitle) {
        const txt   = subtitle.textContent;
        const chars = txt.split('');
        subtitle.innerHTML = chars.map((ch, i) =>
            `<span style="display:inline-block;opacity:0;transform:translateY(8px);transition:opacity .04s ${0.4 + i * 0.025}s,transform .04s ${0.4 + i * 0.025}s">${ch === ' ' ? '&nbsp;' : ch}</span>`
        ).join('');
        requestAnimationFrame(() => {
            subtitle.querySelectorAll('span').forEach(s => {
                s.style.opacity   = '1';
                s.style.transform = 'translateY(0)';
            });
        });
    }

}); // end DOMContentLoaded
