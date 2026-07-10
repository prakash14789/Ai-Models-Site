/**
 * AI Mastery — Shared JavaScript (Modularized)
 * Handles: dynamic component loading, dark mode, mobile menu, navbar scroll,
 *          color themes, roadmap drawer, scroll animations.
 *
 * Include via: <script src="assets/shared.js" defer></script>
 */

(function () {
    'use strict';

    /* ── Detect current chapter from URL ────────────────────── */
    const chapterMatch = window.location.pathname.match(/chapter-(\d+)\.html/i);
    const currentChapter = chapterMatch ? chapterMatch[1].padStart(2, '0') : null;

    /* ── Chapter list (single source of truth) ──────────────── */
    const CHAPTERS = [
        { num: "01", name: "Prompting Guide",   cat: "Basics"         },
        { num: "02", name: "ChatGPT",           cat: "Conversational" },
        { num: "03", name: "Claude",            cat: "Conversational" },
        { num: "04", name: "Gemini",            cat: "Conversational" },
        { num: "05", name: "Perplexity",        cat: "Research"       },
        { num: "06", name: "DeepSeek",          cat: "Reasoning"      },
        { num: "07", name: "Microsoft Copilot", cat: "Productivity"   },
        { num: "08", name: "Grok",              cat: "Social AI"      },
        { num: "09", name: "Lovable",           cat: "Code Agent"     },
        { num: "10", name: "Manus",             cat: "Agentic"        },
        { num: "11", name: "Nano Banana",       cat: "Design"         },
        { num: "12", name: "Leonardo AI",       cat: "Creative"       },
        { num: "13", name: "Meta AI",           cat: "Chat & Gen"     },
        { num: "14", name: "AssemblyAI",        cat: "Audio"          },
        { num: "15", name: "Canva AI",          cat: "Design"         },
        { num: "16", name: "Veo 3",             cat: "Video"          },
        { num: "17", name: "Sora 2",            cat: "Video"          },
        { num: "18", name: "Kimi",              cat: "Context"        },
        { num: "19", name: "Kling AI",          cat: "Video"          }
    ];

    /* ── Load Components Dynamically ────────────────────────── */
    async function loadComponents() {
        const headerContainer = document.getElementById('global-header');
        const footerContainer = document.getElementById('global-footer');
        const drawerContainer = document.getElementById('global-roadmap-drawer');

        const promises = [];

        if (headerContainer) {
            promises.push(
                fetch('components/header.html')
                    .then(res => {
                        if (!res.ok) throw new Error('Header not found');
                        return res.text();
                    })
                    .then(html => { headerContainer.innerHTML = html; })
                    .catch(err => console.error(err))
            );
        }
        if (footerContainer) {
            promises.push(
                fetch('components/footer.html')
                    .then(res => {
                        if (!res.ok) throw new Error('Footer not found');
                        return res.text();
                    })
                    .then(html => { footerContainer.innerHTML = html; })
                    .catch(err => console.error(err))
            );
        }
        if (drawerContainer) {
            promises.push(
                fetch('components/roadmap-drawer.html')
                    .then(res => {
                        if (!res.ok) throw new Error('Roadmap drawer not found');
                        return res.text();
                    })
                    .then(html => { drawerContainer.innerHTML = html; })
                    .catch(err => console.error(err))
            );
        }

        await Promise.all(promises);
    }

    /* ── Apply Active State to Nav Links ────────────────────── */
    function highlightActiveLink() {
        const currentPath = window.location.pathname;
        const navLinks = document.querySelectorAll('header nav a, #mobile-menu a');
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (!href) return;
            
            // Extract the filename (e.g. index.html or chapter-01.html)
            const hrefFilename = href.split('#')[0];
            const isHomePage = currentPath === '/' || currentPath.endsWith('index.html');
            
            let isActive = false;
            if (isHomePage && (href === 'index.html#home' || href.endsWith('#home'))) {
                isActive = true;
            } else if (!isHomePage && hrefFilename && currentPath.endsWith(hrefFilename)) {
                isActive = true;
            }
            
            if (isActive) {
                link.classList.add('text-primary', 'dark:text-blue-400', 'font-bold', 'border-b-2', 'border-primary', 'dark:border-blue-400', 'pb-1');
                link.classList.remove('text-on-surface-variant', 'dark:text-slate-300');
            } else {
                link.classList.remove('text-primary', 'dark:text-blue-400', 'font-bold', 'border-b-2', 'border-primary', 'dark:border-blue-400', 'pb-1');
            }
        });
    }

    /* ── Initialize Page Controls and Event Listeners ───────── */
    function initializeControls() {
        /* ── Dark Mode ───────────────────────────────────────────── */
        const htmlEl   = document.documentElement;
        const toggleBtn = document.getElementById('dark-mode-toggle');
        const darkIcon  = document.getElementById('dark-mode-icon');

        function applyDarkMode(isDark) {
            if (isDark) {
                htmlEl.classList.add('dark');
                if (darkIcon) darkIcon.textContent = 'light_mode';
            } else {
                htmlEl.classList.remove('dark');
                if (darkIcon) darkIcon.textContent = 'dark_mode';
            }
        }

        // Init from localStorage or system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const savedTheme  = localStorage.getItem('theme');
        applyDarkMode(savedTheme === 'dark' || (!savedTheme && prefersDark));

        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                const nowDark = htmlEl.classList.contains('dark');
                localStorage.setItem('theme', nowDark ? 'light' : 'dark');
                applyDarkMode(!nowDark);
            });
        }

        /* ── Mobile Menu ─────────────────────────────────────────── */
        const menuToggle = document.getElementById('menu-toggle');
        const mobileMenu = document.getElementById('mobile-menu');

        if (menuToggle && mobileMenu) {
            menuToggle.addEventListener('click', () => {
                const hidden = mobileMenu.classList.contains('hidden');
                mobileMenu.classList.toggle('hidden', !hidden);
                mobileMenu.classList.toggle('flex', hidden);
            });
        }

        /* ── Navbar Scroll Shadow ────────────────────────────────── */
        const header = document.querySelector('header');
        if (header) {
            window.addEventListener('scroll', () => {
                if (window.scrollY > 20) {
                    header.classList.add('shadow-xl', 'bg-white/90', 'dark:bg-slate-950/90');
                } else {
                    header.classList.remove('shadow-xl', 'bg-white/90', 'dark:bg-slate-950/90');
                }
            }, { passive: true });
        }

        /* ── Color Theme Switcher ────────────────────────────────── */
        const THEME_CONFIGS = {
            quantum:  { primary: '#0058bc', secondary: '#6d36d4' },
            cyberpunk:{ primary: '#d946ef', secondary: '#6366f1' },
            horizon:  { primary: '#f97316', secondary: '#ec4899' },
            forest:   { primary: '#10b981', secondary: '#06b6d4' }
        };

        function applyColorTheme(name) {
            const cfg = THEME_CONFIGS[name] || THEME_CONFIGS.quantum;
            htmlEl.style.setProperty('--primary-color',   cfg.primary);
            htmlEl.style.setProperty('--secondary-color', cfg.secondary);
            localStorage.setItem('color_theme', name);

            document.querySelectorAll('.theme-dot').forEach(dot => {
                dot.classList.toggle('active', dot.getAttribute('data-theme') === name);
            });

            // Update Three.js globe colors if present on index page
            if (typeof window.updateThreeJsColors === 'function') {
                window.updateThreeJsColors(cfg.primary, cfg.secondary);
            }
        }

        document.querySelectorAll('.theme-dot').forEach(dot => {
            dot.addEventListener('click', () => applyColorTheme(dot.getAttribute('data-theme')));
        });

        applyColorTheme(localStorage.getItem('color_theme') || 'quantum');

        /* ── Roadmap Drawer ──────────────────────────────────────── */
        const roadmapDrawer         = document.getElementById('roadmap-drawer');
        const roadmapTrigger        = document.getElementById('nav-roadmap-trigger');
        const mobileRoadmapTrigger  = document.getElementById('mobile-roadmap-trigger');
        const closeDrawerBtn        = document.getElementById('close-drawer');
        const fastTrackWidget       = document.getElementById('fast-track-widget'); // index only

        function openDrawer()  { if (roadmapDrawer) { roadmapDrawer.classList.remove('translate-x-full'); initRoadmap(); updateProgressSummary(); } }
        function closeDrawer() { if (roadmapDrawer) roadmapDrawer.classList.add('translate-x-full'); }

        function toggleDrawer() {
            if (!roadmapDrawer) return;
            roadmapDrawer.classList.contains('translate-x-full') ? openDrawer() : closeDrawer();
        }

        if (roadmapTrigger)       roadmapTrigger.addEventListener('click', toggleDrawer);
        if (closeDrawerBtn)       closeDrawerBtn.addEventListener('click', closeDrawer);
        if (fastTrackWidget)      fastTrackWidget.addEventListener('click', toggleDrawer);
        if (mobileRoadmapTrigger) {
            mobileRoadmapTrigger.addEventListener('click', () => {
                toggleDrawer();
                if (mobileMenu) { mobileMenu.classList.add('hidden'); mobileMenu.classList.remove('flex'); }
            });
        }

        // Close drawer on outside click
        document.addEventListener('click', (e) => {
            if (!roadmapDrawer || roadmapDrawer.classList.contains('translate-x-full')) return;
            const clickedOutside = !roadmapDrawer.contains(e.target)
                && e.target !== roadmapTrigger
                && e.target !== mobileRoadmapTrigger
                && !(fastTrackWidget && fastTrackWidget.contains(e.target));
            if (clickedOutside) closeDrawer();
        });

        function initRoadmap() {
            const container = document.getElementById('roadmap-timeline-container');
            if (!container) return;
            container.innerHTML = '';
            const progress = JSON.parse(localStorage.getItem('roadmap_progress') || '{}');

            CHAPTERS.forEach(ch => {
                const isDone    = !!progress[ch.num];
                const isCurrent = ch.num === currentChapter;

                const item = document.createElement('div');
                item.className = `flex gap-md items-start p-sm rounded-xl border border-transparent transition-all ${
                    isCurrent
                        ? 'bg-primary/5 dark:bg-blue-500/10 border-primary/20 dark:border-blue-500/20'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`;

                item.innerHTML = `
                    <button class="roadmap-checkbox p-0.5 rounded-full border-2 transition-all flex items-center justify-center mt-0.5 ${
                        isDone ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-outline/40 hover:border-primary dark:text-slate-400'
                    }" data-num="${ch.num}">
                        <span class="material-symbols-outlined text-[16px]">${isDone ? 'check' : 'radio_button_unchecked'}</span>
                    </button>
                    <div class="flex-1 min-w-0">
                        <div class="flex justify-between items-start gap-xs">
                            <a href="chapter-${ch.num}.html" class="font-heading font-bold text-sm text-on-surface dark:text-white hover:text-primary dark:hover:text-blue-400 transition-colors truncate">
                                Day ${ch.num}: ${ch.name}
                            </a>
                            <span class="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full shrink-0">${ch.cat}</span>
                        </div>
                    </div>`;
                container.appendChild(item);
            });

            // Wire checkboxes
            container.querySelectorAll('.roadmap-checkbox').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const num  = btn.getAttribute('data-num');
                    const prog = JSON.parse(localStorage.getItem('roadmap_progress') || '{}');
                    prog[num] ? delete prog[num] : (prog[num] = true);
                    localStorage.setItem('roadmap_progress', JSON.stringify(prog));
                    initRoadmap();
                    updateProgressSummary();
                });
            });
        }

        function updateProgressSummary() {
            const progress  = JSON.parse(localStorage.getItem('roadmap_progress') || '{}');
            const doneCount = Object.keys(progress).length;
            const pct       = Math.round((doneCount / CHAPTERS.length) * 100);

            const ringFill = document.getElementById('progress-ring-fill');
            const pctTxt   = document.getElementById('progress-percentage');
            const title    = document.getElementById('progress-summary-title');
            const desc     = document.getElementById('progress-summary-desc');

            if (ringFill) ringFill.setAttribute('stroke-dasharray', `${pct}, 100`);
            if (pctTxt)   pctTxt.textContent = `${pct}%`;

            if (title && desc) {
                if (doneCount === 0) {
                    title.textContent = 'No Chapters Completed';
                    desc.textContent  = 'Mark tasks to track your certification progress.';
                } else if (doneCount === CHAPTERS.length) {
                    title.textContent = 'Curriculum Complete! 🎉';
                    desc.textContent  = "You've finished all 19 chapters and unlocked certification.";
                } else {
                    title.textContent = `${doneCount} of ${CHAPTERS.length} Completed`;
                    desc.textContent  = `${CHAPTERS.length - doneCount} days remaining to finish your training.`;
                }
            }
        }

        /* ── Scroll Animations ───────────────────────────────────── */
        const fadeUpEls = document.querySelectorAll('.fade-up');
        if (fadeUpEls.length) {
            const fadeObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity   = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, { threshold: 0.1 });
            fadeUpEls.forEach(el => fadeObserver.observe(el));
        }

        const revealUpEls = document.querySelectorAll('.reveal-up');
        if (revealUpEls.length) {
            const revealObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) entry.target.classList.add('active');
                });
            }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
            revealUpEls.forEach(el => revealObserver.observe(el));
        }

        /* ── Smooth scroll for anchor links (index.html) ────────── */
        document.querySelectorAll('a[href^="#"], a[href^="index.html#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                const isHomePage = window.location.pathname === '/' || window.location.pathname.endsWith('index.html');
                
                // If we are on the homepage and the link is an anchor on index.html
                if (isHomePage) {
                    const targetId = href.includes('#') ? href.split('#')[1] : null;
                    if (targetId) {
                        const target = document.getElementById(targetId);
                        if (target) {
                            e.preventDefault();
                            target.scrollIntoView({ behavior: 'smooth' });
                            
                            // Close mobile menu if open
                            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                                mobileMenu.classList.add('hidden');
                                mobileMenu.classList.remove('flex');
                            }
                        }
                    }
                }
            });
        });

        /* ── Chapter checkbox → auto-mark roadmap progress ──────── */
        if (currentChapter) {
            document.querySelectorAll('input[type="checkbox"]').forEach(chk => {
                chk.addEventListener('change', () => {
                    if (chk.checked) {
                        const prog = JSON.parse(localStorage.getItem('roadmap_progress') || '{}');
                        prog[currentChapter] = true;
                        localStorage.setItem('roadmap_progress', JSON.stringify(prog));
                    }
                });
            });
        }
    }

    // Load components and then initialize all controls
    document.addEventListener('DOMContentLoaded', async () => {
        await loadComponents();
        highlightActiveLink();
        initializeControls();
    });

})();
