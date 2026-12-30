// Portfolio project data for interactive modal & Prev/Next navigation (strictly from uploaded CV)
const PROJECT_ORDER = ['twiggygenie', 'agentsql', 'studyrag', 'laptop'];

const PROJECT_DETAILS = {
    twiggygenie: {
        title: 'TwiggyGenie',
        subtitle: 'AI-Powered Multi-Agent Food Ordering Assistant',
        date: 'Nov 26 – Dec 26',
        image: 'assets/twiggygenie.jpg',
        alt: 'TwiggyGenie AI-Powered Multi-Agent Food Ordering Assistant interface preview',
        metrics: ['120+ Restaurants', '3,000+ Dishes', 'Target: 30% Faster Handling', 'Target: 40% Efficiency'],
        highlights: [
            'Developed an AI-powered food ordering assistant supporting restaurant discovery, menu search, and personalized recommendations across 120+ restaurants and 3,000+ dishes.',
            'Designed a LangGraph-based multi-agent workflow with MCP tool integration, automating restaurant discovery, cart operations, and order-related tasks while targeting 30% faster request handling.',
            'Implemented cart management, order previews, confirmation-based ordering, and budget controls, targeting 40% improved ordering efficiency through conversational interactions.'
        ],
        tech: ['Python', 'Django', 'LangGraph', 'MCP', 'Groq API', 'SQLite', 'SQLAlchemy'],
        github: 'https://github.com/Kamran0018/Twiggy-Genie'
    },
    agentsql: {
        title: 'AgentSQL',
        subtitle: 'AI-Powered Text-to-SQL Data Agent',
        date: 'Oct 26 – Nov 26',
        image: 'assets/agentsql.jpg',
        alt: 'AgentSQL AI-Powered Text-to-SQL Data Agent interface preview',
        metrics: ['5 Data Sources', '3-Layer SQL Security', '52/52 Tests Passed', 'Target: 40% Faster Retrieval'],
        highlights: [
            'Engineered a LangGraph-based multi-agent workflow to convert natural-language questions into SQL, correct failed queries, and visualize results through Chart.js, targeting 40% faster data retrieval.',
            'Established 3-layer SQL security using SQLGlot AST parsing to restrict SQL injection attempts, unauthorized DDL/DML operations, and dangerous SQL functions, strengthening query validation.',
            "Integrated 5 data sources (CSV, Excel, SQLite, PostgreSQL, and MySQL) with automated query correction, achieving 52/52 passing test cases across the project's test suite."
        ],
        tech: ['Python', 'Django', 'LangGraph', 'Groq API', 'SQLAlchemy', 'SQLGlot', 'Chart.js'],
        github: 'https://github.com/Kamran0018/AgentSQL'
    },
    studyrag: {
        title: 'StudyRAG',
        subtitle: 'Intelligent Document Research Assistant',
        date: 'Aug 26 – Sep 26',
        image: 'assets/studyrag.jpg',
        alt: 'StudyRAG Intelligent Document Research Assistant interface preview',
        metrics: ['PDF & DOCX', '0–100% Confidence Score', 'Target: 50% Less Search Effort', 'Target: 95% Traceability'],
        highlights: [
            'Architected a Retrieval-Augmented Generation (RAG) system to extract, chunk, and retrieve relevant information from PDF and DOCX documents, reducing manual document-search effort by a target of 50%.',
            'Enabled interactive source citations with document text, page references, and direct PDF links, targeting 95% citation traceability for generated responses.',
            'Introduced an evidence-based confidence scoring mechanism with a 0–100% score to assess answer support and identify potentially unsupported responses.'
        ],
        tech: ['Python', 'Django', 'Groq API', 'RAG', 'PyPDF', 'python-docx', 'SQLite'],
        github: 'https://github.com/Kamran0018/studyrag'
    },
    laptop: {
        title: 'Laptop Price Predictor',
        subtitle: 'Machine Learning Price Estimation Web App',
        date: 'Mar 25 – Apr 25',
        image: 'assets/laptop_v2.jpg',
        alt: 'Laptop Price Predictor Streamlit and Scikit-learn web app preview',
        metrics: ['R² Score: 80.73%', 'Scikit-learn', 'Streamlit Web App'],
        highlights: [
            'Created a Streamlit web application to accurately estimate laptop prices based on RAM, processor, storage, brand, and other hardware specifications using machine learning.',
            'Optimized data preprocessing through PPI calculation, categorical encoding, and feature engineering to improve model input quality, consistency, and prediction reliability.',
            'Deployed a Scikit-learn model for laptop price prediction, achieving an R² score of 80.73%.'
        ],
        tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Streamlit'],
        github: 'https://github.com/Kamran0018/Laptop-price-Predictor'
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    // Toast notification helper
    const toast = document.getElementById('toast');
    let toastTimer = null;
    const showToast = (message) => {
        if (!toast) return;
        toast.textContent = message;
        toast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.hidden = true;
        }, 2200);
    };

    // 1. Mobile Navigation Toggle
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    const closeMobileMenu = () => {
        if (!hamburger || !navLinks) return;
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    };

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            hamburger.classList.toggle('active', isOpen);
            hamburger.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                closeMobileMenu();
            }
        });
    }

    // 2. Scroll Effects (Navbar, Progress Bar, Back-to-Top, Active Nav)
    const navbar = document.querySelector('.navbar');
    const scrollProgress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    const sections = document.querySelectorAll('main section[id]');
    const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

    const handleScroll = () => {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        if (navbar) navbar.classList.toggle('scrolled', scrollY > 30);
        if (scrollProgress && docHeight > 0) {
            scrollProgress.style.width = `${Math.min((scrollY / docHeight) * 100, 100)}%`;
        }
        if (backToTop) backToTop.classList.toggle('visible', scrollY > 480);

        let currentId = 'home';
        sections.forEach(section => {
            if (scrollY >= section.offsetTop - 135) {
                currentId = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.toggle('active', item.getAttribute('href') === `#${currentId}`);
        });

        // Reveal any element scrolled into or above viewport immediately
        document.querySelectorAll('.reveal:not(.active)').forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight * 1.15) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // 3. Typing Effect (CV-accurate roles)
    const typingSpan = document.querySelector('.typing-text');
    const roles = [
        'Multi-Agent AI Developer',
        'Python & Django Developer',
        'RAG Systems Builder',
        'Machine Learning Developer',
        'CS Engineering Student'
    ];

    if (typingSpan && !prefersReducedMotion) {
        let roleIndex = 0;
        let charIndex = roles[0].length;
        let isDeleting = true;

        const tick = () => {
            const currentRole = roles[roleIndex];
            if (!isDeleting) {
                charIndex++;
                typingSpan.textContent = currentRole.slice(0, charIndex);
                if (charIndex === currentRole.length) {
                    isDeleting = true;
                    setTimeout(tick, 1800);
                    return;
                }
                setTimeout(tick, 72);
            } else {
                charIndex--;
                typingSpan.textContent = currentRole.slice(0, charIndex);
                if (charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    setTimeout(tick, 380);
                    return;
                }
                setTimeout(tick, 38);
            }
        };

        setTimeout(tick, 1900);
    }

    // 4. Cursor-Tracked Spotlight Sheen & Subtle Hero Portrait Tilt
    if (finePointer && !prefersReducedMotion) {
        document.querySelectorAll('.spotlight-card').forEach(card => {
            card.addEventListener('pointermove', (e) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                card.style.setProperty('--my', `${e.clientY - rect.top}px`);
            });
        });

        const heroTilt = document.getElementById('heroTiltCard');
        if (heroTilt) {
            heroTilt.addEventListener('pointermove', (e) => {
                const rect = heroTilt.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                heroTilt.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
            });
            heroTilt.addEventListener('pointerleave', () => {
                heroTilt.style.transform = '';
            });
        }
    }

    // 5. Reveal Animations + Metric Count-Up
    const revealElements = document.querySelectorAll('.reveal');
    const animateCounters = (container) => {
        container.querySelectorAll('[data-count-target]').forEach(el => {
            if (el.dataset.counted === 'true') return;
            el.dataset.counted = 'true';
            const target = parseFloat(el.dataset.countTarget);
            const decimals = parseInt(el.dataset.countDecimals || '0', 10);
            const suffix = el.dataset.countSuffix || '';
            const duration = 900;
            const start = performance.now();

            const step = (now) => {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const value = target * eased;
                el.textContent = `${value.toFixed(decimals)}${suffix}`;
                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    el.textContent = `${target.toFixed(decimals)}${suffix}`;
                }
            };
            requestAnimationFrame(step);
        });
    };

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        revealElements.forEach(el => el.classList.add('active'));
    } else {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        if (entry.target.classList.contains('about-stats')) {
                            animateCounters(entry.target);
                        }
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
        );
        revealElements.forEach(el => revealObserver.observe(el));

        // Safety fallback so nothing ever stays hidden in unusual print/screenshot contexts
        setTimeout(() => {
            revealElements.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight * 1.4) {
                    el.classList.add('active');
                }
            });
        }, 1200);
    }

    // 6. Project Category Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterButtons.forEach(b => {
                const active = b === btn;
                b.classList.toggle('active', active);
                b.setAttribute('aria-selected', String(active));
            });

            projectCards.forEach(card => {
                const matches = filter === 'all' || card.dataset.category === filter;
                card.classList.toggle('is-hidden', !matches);
                if (matches) card.classList.add('active');
            });
        });
    });

    // 7. Accessible Modals (Certificate & Project Detail with Prev/Next)
    let activeModal = null;
    let lastFocused = null;
    let currentProjectKey = null;

    const openModal = (modalEl) => {
        if (!modalEl) return;
        lastFocused = document.activeElement;
        modalEl.hidden = false;
        activeModal = modalEl;
        document.body.style.overflow = 'hidden';
        const closeBtn = modalEl.querySelector('.close-modal');
        if (closeBtn) closeBtn.focus();
    };

    const closeModal = () => {
        if (!activeModal) return;
        activeModal.hidden = true;
        document.body.style.overflow = '';
        if (activeModal.id === 'certModal') {
            const img = document.getElementById('certModalImg');
            if (img) img.src = '';
        }
        activeModal = null;
        if (lastFocused && typeof lastFocused.focus === 'function') {
            lastFocused.focus();
        }
    };

    document.querySelectorAll('[data-close-modal]').forEach(el => {
        el.addEventListener('click', closeModal);
    });

    // Certificate Modal
    const certModal = document.getElementById('certModal');
    const certModalImg = document.getElementById('certModalImg');
    const certModalTitle = document.getElementById('certModalTitle');
    const certModalPdf = document.getElementById('certModalPdf');

    document.querySelectorAll('.view-cert-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const src = btn.getAttribute('data-cert');
            const title = btn.getAttribute('data-cert-title') || 'Certificate';
            const pdf = btn.getAttribute('data-cert-pdf');
            if (!src || !certModal || !certModalImg) return;
            certModalImg.src = src;
            certModalImg.alt = title;
            if (certModalTitle) certModalTitle.textContent = title;
            if (certModalPdf) {
                if (pdf) {
                    certModalPdf.href = pdf;
                    certModalPdf.hidden = false;
                } else {
                    certModalPdf.hidden = true;
                }
            }
            openModal(certModal);
        });
    });

    // Project Detail Modal
    const projectModal = document.getElementById('projectModal');
    const projectModalTitle = document.getElementById('projectModalTitle');
    const projectModalDate = document.getElementById('projectModalDate');
    const projectModalImg = document.getElementById('projectModalImg');
    const projectModalSubtitle = document.getElementById('projectModalSubtitle');
    const projectModalMetrics = document.getElementById('projectModalMetrics');
    const projectModalHighlights = document.getElementById('projectModalHighlights');
    const projectModalTech = document.getElementById('projectModalTech');
    const projectModalGithub = document.getElementById('projectModalGithub');
    const modalPrevBtn = document.getElementById('modalPrevProject');
    const modalNextBtn = document.getElementById('modalNextProject');

    const renderProjectModal = (key) => {
        const data = PROJECT_DETAILS[key];
        if (!data || !projectModal) return;
        currentProjectKey = key;

        projectModalTitle.textContent = data.title;
        projectModalDate.textContent = data.date;
        projectModalImg.src = data.image;
        projectModalImg.alt = data.alt;
        projectModalSubtitle.textContent = data.subtitle;

        projectModalMetrics.innerHTML = '';
        data.metrics.forEach(metric => {
            const span = document.createElement('span');
            span.className = 'project-metric-pill';
            span.textContent = metric;
            projectModalMetrics.appendChild(span);
        });

        projectModalHighlights.innerHTML = '';
        data.highlights.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            projectModalHighlights.appendChild(li);
        });

        projectModalTech.innerHTML = '';
        data.tech.forEach(tech => {
            const span = document.createElement('span');
            span.textContent = tech;
            projectModalTech.appendChild(span);
        });

        projectModalGithub.href = data.github;
    };

    document.querySelectorAll('.open-project-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            renderProjectModal(btn.dataset.project);
            openModal(projectModal);
        });
    });

    const cycleProject = (delta) => {
        if (!currentProjectKey) return;
        const idx = PROJECT_ORDER.indexOf(currentProjectKey);
        const nextIdx = (idx + delta + PROJECT_ORDER.length) % PROJECT_ORDER.length;
        renderProjectModal(PROJECT_ORDER[nextIdx]);
    };

    if (modalPrevBtn) modalPrevBtn.addEventListener('click', () => cycleProject(-1));
    if (modalNextBtn) modalNextBtn.addEventListener('click', () => cycleProject(1));

    document.addEventListener('keydown', (e) => {
        if (!activeModal) return;
        if (e.key === 'Escape') closeModal();
        if (activeModal.id === 'projectModal') {
            if (e.key === 'ArrowLeft') cycleProject(-1);
            if (e.key === 'ArrowRight') cycleProject(1);
        }
    });

    // 8. One-Click Copy Buttons (Email & Phone)
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const value = btn.dataset.copy;
            if (!value) return;
            try {
                await navigator.clipboard.writeText(value);
                showToast(`Copied: ${value}`);
            } catch {
                // Fallback for file:// or restricted clipboard
                const input = document.createElement('input');
                input.value = value;
                document.body.appendChild(input);
                input.select();
                document.execCommand('copy');
                input.remove();
                showToast(`Copied: ${value}`);
            }
        });
    });

    // 9. Contact Form Submission via FormSubmit AJAX
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const submitBtn = document.getElementById('contactSubmitBtn');

    if (contactForm && submitBtn && formStatus) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            const originalBtnHTML = submitBtn.innerHTML;
            submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin" aria-hidden="true"></i>';
            submitBtn.disabled = true;
            formStatus.className = 'form-status';
            formStatus.textContent = 'Sending your message...';

            const formData = new FormData(contactForm);
            const payload = {};
            formData.forEach((value, key) => {
                if (key !== '_captcha') payload[key] = value;
            });

            try {
                const response = await fetch('https://formsubmit.co/ajax/mdkamran7506@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json'
                    },
                    body: JSON.stringify(payload)
                });
                const data = await response.json();

                if (data.success === 'true' || data.success === true) {
                    formStatus.className = 'form-status success';
                    formStatus.textContent = 'Message sent successfully. Thank you for reaching out!';
                    contactForm.reset();
                } else {
                    throw new Error('Submission rejected');
                }
            } catch {
                formStatus.className = 'form-status error';
                formStatus.innerHTML = 'Could not send right now. Please email <a href="mailto:mdkamran7506@gmail.com" style="text-decoration:underline;color:#f2d36b;">mdkamran7506@gmail.com</a>.';
            } finally {
                submitBtn.innerHTML = originalBtnHTML;
                submitBtn.disabled = false;
            }
        });
    }

    // 10. Calm, Non-Flickering Particle Background
    if (!prefersReducedMotion) {
        new ParticleSystem();
    }
});

class Particle {
    constructor(canvas, ctx) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.radius = Math.random() * 1.3 + 0.5;
        this.opacity = Math.random() * 0.34 + 0.12;
        this.rgb = Math.random() > 0.25 ? '212, 175, 55' : '224, 82, 82';
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > this.canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > this.canvas.height) this.vy *= -1;
    }

    draw() {
        this.ctx.beginPath();
        this.ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        this.ctx.fillStyle = `rgba(${this.rgb}, ${this.opacity})`;
        this.ctx.fill();
    }
}

class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('bg-canvas');
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.connectionDistance = 128;
        this.init();
        this.animate();
        window.addEventListener('resize', () => this.init(), { passive: true });
    }

    init() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        const count = Math.min(Math.floor(window.innerWidth / 25), 50);
        this.particles = [];
        for (let i = 0; i < count; i++) {
            this.particles.push(new Particle(this.canvas, this.ctx));
        }
    }

    drawConnections() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const p1 = this.particles[i];
                const p2 = this.particles[j];
                const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

                if (dist < this.connectionDistance) {
                    const opacity = (1 - dist / this.connectionDistance) * 0.1;
                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = `rgba(212, 175, 55, ${opacity})`;
                    this.ctx.lineWidth = 0.6;
                    this.ctx.stroke();
                }
            }
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.particles.forEach(p => {
            p.update();
            p.draw();
        });
        this.drawConnections();
        requestAnimationFrame(() => this.animate());
    }
}
