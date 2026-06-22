// ============================================
// LANDING PAGE - ESCRITÓRIO DE ADVOCACIA
// Oliveira & Associados Advogados
// ============================================

// ============================================
// CONFIGURAÇÕES EDITÁVEIS
// ============================================
const CONFIG = {
    // EDITÁVEL: Número do WhatsApp (apenas números, com DDI)
    whatsappNumber: '5511987654321',

    // EDITÁVEL: Mensagem padrão do WhatsApp
    whatsappMessage: 'Olá! Gostaria de agendar uma consulta jurídica.',

    // EDITÁVEL: E-mail para onde enviar o formulário (se integrado com backend)
    contactEmail: 'contato@oliveiraadvogados.com.br',

    // EDITÁVEL: Tempo de animação ao scroll (em milissegundos)
    scrollAnimationDuration: 600,

    // EDITÁVEL: Offset do scroll (pixels do topo)
    scrollOffset: 80
};

// ============================================
// PAGE LOADER
// ============================================
window.addEventListener('load', () => {
    const loader = document.getElementById('page-loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 2000);
    }
});

// ============================================
// SCROLL PROGRESS BAR
// ============================================
const scrollProgressBar = document.getElementById('scroll-progress');
function updateScrollProgress() {
    if (!scrollProgressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgressBar.style.width = progress + '%';
}
window.addEventListener('scroll', updateScrollProgress);

// ============================================
// TEXT REVEAL ANIMATION
// ============================================
const textRevealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            textRevealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.text-reveal').forEach(el => textRevealObserver.observe(el));

// ============================================
// 3D TILT CARDS
// ============================================
document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        card.style.boxShadow = `${-rotateY * 2}px ${rotateX * 2}px 30px rgba(0,0,0,0.12)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.boxShadow = '';
    });
});

// ============================================
// PARALLAX SUAVE
// ============================================
function parallaxScroll() {
    const scrollY = window.scrollY;
    document.querySelectorAll('.galeria__item img, .sobre__image img').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const speed = 0.05;
            const offset = (rect.top - window.innerHeight / 2) * speed;
            el.style.transform = `translateY(${offset}px) scale(1.05)`;
        }
    });
}
window.addEventListener('scroll', parallaxScroll);

// ============================================
// PARTÍCULAS DOURADAS NO HERO
// ============================================
const particleCanvas = document.getElementById('hero-particles');
if (particleCanvas) {
    const ctx = particleCanvas.getContext('2d');
    let particles = [];
    const particleCount = 40;

    function resizeParticleCanvas() {
        const heroCarousel = document.querySelector('.hero__carousel');
        if (heroCarousel) {
            particleCanvas.width = heroCarousel.offsetWidth;
            particleCanvas.height = heroCarousel.offsetHeight;
        }
    }

    function createParticle() {
        return {
            x: Math.random() * particleCanvas.width,
            y: Math.random() * particleCanvas.height,
            size: Math.random() * 3 + 1,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.3 - 0.2,
            opacity: Math.random() * 0.5 + 0.1
        };
    }

    function initParticles() {
        resizeParticleCanvas();
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(createParticle());
        }
    }

    function drawParticles() {
        ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(201, 162, 39, ${p.opacity})`;
            ctx.fill();

            p.x += p.speedX;
            p.y += p.speedY;

            if (p.y < -10 || p.x < -10 || p.x > particleCanvas.width + 10) {
                p.x = Math.random() * particleCanvas.width;
                p.y = particleCanvas.height + 10;
                p.opacity = Math.random() * 0.5 + 0.1;
            }
        });
        requestAnimationFrame(drawParticles);
    }

    initParticles();
    drawParticles();
    window.addEventListener('resize', resizeParticleCanvas);
}

// ============================================
// CARROSSÉIS ARRASTÁVEIS INFINITOS
// ============================================
function initDragCarousel(selector) {
    const container = document.querySelector(selector);
    if (!container) return;

    // Duplicar itens para loop infinito
    const items = [...container.children];
    items.forEach(item => {
        const clone = item.cloneNode(true);
        container.appendChild(clone);
    });

    // Drag to scroll
    let isDown = false;
    let startX;
    let scrollLeft;

    container.querySelectorAll('img').forEach(img => {
        img.addEventListener('dragstart', (e) => e.preventDefault());
    });

    container.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - container.offsetLeft;
        scrollLeft = container.scrollLeft;
        e.preventDefault();
    });

    container.addEventListener('mouseleave', () => { isDown = false; });
    container.addEventListener('mouseup', () => { isDown = false; });

    container.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - container.offsetLeft;
        const walk = (x - startX) * 2;
        container.scrollLeft = scrollLeft - walk;
    });

    // Touch support
    container.addEventListener('touchstart', (e) => {
        startX = e.touches[0].pageX - container.offsetLeft;
        scrollLeft = container.scrollLeft;
    }, { passive: true });

    container.addEventListener('touchmove', (e) => {
        const x = e.touches[0].pageX - container.offsetLeft;
        const walk = (x - startX) * 1.5;
        container.scrollLeft = scrollLeft - walk;
    }, { passive: true });

    // Loop infinito
    container.addEventListener('scroll', () => {
        const maxScroll = container.scrollWidth / 2;
        if (container.scrollLeft >= maxScroll) {
            container.scrollLeft -= maxScroll;
        } else if (container.scrollLeft <= 0) {
            container.scrollLeft += maxScroll;
        }
    });

    // Auto scroll lento
    let autoScroll = setInterval(() => {
        if (!isDown) container.scrollLeft += 1;
    }, 30);

    container.addEventListener('mouseenter', () => clearInterval(autoScroll));
    container.addEventListener('mouseleave', () => {
        autoScroll = setInterval(() => {
            if (!isDown) container.scrollLeft += 1;
        }, 30);
    });
}

initDragCarousel('.servicos__container');
initDragCarousel('.depoimentos__container');
initDragCarousel('.destaques__container');

// ============================================
// MENU MOBILE - TOGGLE
// ============================================
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

// Abrir menu mobile
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
        document.body.style.overflow = 'hidden'; // Prevenir scroll
    });
}

// Fechar menu mobile
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
        document.body.style.overflow = 'auto'; // Restaurar scroll
    });
}

// ============================================
// FECHAR MENU AO CLICAR EM LINK
// ============================================
const navLinks = document.querySelectorAll('.nav__link');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
        document.body.style.overflow = 'auto';
    });
});

// ============================================
// CARROSSEL HERO
// ============================================
const carousel = {
    slides: document.querySelectorAll('.carousel__slide'),
    dots: document.querySelectorAll('.carousel__dot'),
    prevBtn: document.querySelector('.carousel__arrow--prev'),
    nextBtn: document.querySelector('.carousel__arrow--next'),
    currentIndex: 0,
    intervalTime: 5000,
    interval: null,

    init() {
        if (!this.slides.length) return;
        this.prevBtn?.addEventListener('click', () => { this.prev(); this.resetInterval(); });
        this.nextBtn?.addEventListener('click', () => { this.next(); this.resetInterval(); });
        this.dots.forEach(dot => {
            dot.addEventListener('click', () => {
                this.goTo(parseInt(dot.dataset.slide));
                this.resetInterval();
            });
        });
        this.startInterval();
    },

    goTo(index) {
        this.slides[this.currentIndex].classList.remove('active');
        this.dots[this.currentIndex]?.classList.remove('active');
        this.currentIndex = (index + this.slides.length) % this.slides.length;
        this.slides[this.currentIndex].classList.add('active');
        this.dots[this.currentIndex]?.classList.add('active');
    },

    next() { this.goTo(this.currentIndex + 1); },
    prev() { this.goTo(this.currentIndex - 1); },

    startInterval() {
        this.interval = setInterval(() => this.next(), this.intervalTime);
    },

    resetInterval() {
        clearInterval(this.interval);
        this.startInterval();
    }
};

carousel.init();

// ============================================
// ACTIVE LINK NO SCROLL
// ============================================
function activeLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink?.classList.add('active-link');
        } else {
            navLink?.classList.remove('active-link');
        }
    });
}

window.addEventListener('scroll', activeLink);

// ============================================
// SCROLL SUAVE PARA ÂNCORAS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');

        if (targetId === '#') return;

        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - CONFIG.scrollOffset;

            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// HEADER FIXO COM SHADOW AO SCROLL
// ============================================
function scrollHeader() {
    const header = document.getElementById('header');

    if (window.scrollY >= 50) {
        header.classList.add('scroll-header');
    } else {
        header.classList.remove('scroll-header');
    }
}

window.addEventListener('scroll', scrollHeader);

// ============================================
// BOTÃO SCROLL TO TOP
// ============================================
const scrollTopButton = document.getElementById('scroll-top');

function showScrollTop() {
    if (window.scrollY >= 400) {
        scrollTopButton.classList.add('show');
    } else {
        scrollTopButton.classList.remove('show');
    }
}

window.addEventListener('scroll', showScrollTop);

if (scrollTopButton) {
    scrollTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// FAQ ACORDEÃO
// ============================================
const faqItems = document.querySelectorAll('.faq__item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq__question');

    question.addEventListener('click', () => {
        // Fechar outros itens (opcional - remova para permitir múltiplos abertos)
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });

        // Toggle do item atual
        item.classList.toggle('active');
    });
});


// ============================================
// ANIMAÇÕES AO SCROLL (AOS - Animate On Scroll)
// ============================================
function animateOnScroll() {
    const elements = document.querySelectorAll('[data-aos]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-aos-delay') || 0;

                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);

                // Desconectar após animar (animação única)
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });

    elements.forEach(element => {
        observer.observe(element);
    });
}

// Inicializar animações ao carregar a página
document.addEventListener('DOMContentLoaded', animateOnScroll);

// ============================================
// COUNTER ANIMADO (NÚMEROS NO HERO)
// ============================================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16); // 60 FPS

    const timer = setInterval(() => {
        start += increment;

        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + '+';
        }
    }, 16);
}

// Inicializar contadores quando visíveis
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const numbers = entry.target.querySelectorAll('.stat__number');

            numbers.forEach(number => {
                const text = number.textContent;
                const value = parseInt(text.replace(/\D/g, ''));
                const hasPercent = text.includes('%');

                animateCounter(number, value, 2000);

                if (hasPercent) {
                    setTimeout(() => {
                        number.textContent = value + '%';
                    }, 2000);
                }
            });

            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-bar__container') || document.querySelector('.hero__stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}


// ============================================
// LAZY LOADING DE IMAGENS (se adicionar imagens reais)
// ============================================
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

lazyLoadImages();


// ============================================
// ANALYTICS - RASTREAMENTO DE EVENTOS (Opcional)
// ============================================
function trackEvent(category, action, label) {
    // EDITÁVEL: Integre com Google Analytics, Meta Pixel, etc.
    console.log('Evento rastreado:', { category, action, label });

    // Exemplo com Google Analytics (GA4)
    /*
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
    */
}

// Rastrear cliques no WhatsApp
const whatsappButton = document.getElementById('whatsapp-float');
if (whatsappButton) {
    whatsappButton.addEventListener('click', () => {
        trackEvent('Contato', 'Clique', 'WhatsApp Flutuante');
    });
}


// Rastrear cliques em áreas de atuação
const servicoCards = document.querySelectorAll('.servico__card');
servicoCards.forEach((card, index) => {
    card.addEventListener('click', () => {
        const serviceName = card.querySelector('.servico__title').textContent;
        trackEvent('Serviços', 'Clique', serviceName);
    });
});

// ============================================
// PERFORMANCE - DEBOUNCE PARA SCROLL
// ============================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Aplicar debounce nas funções de scroll
const debouncedScrollHeader = debounce(scrollHeader, 10);
const debouncedShowScrollTop = debounce(showScrollTop, 10);
const debouncedActiveLink = debounce(activeLink, 10);

window.addEventListener('scroll', debouncedScrollHeader);
window.addEventListener('scroll', debouncedShowScrollTop);
window.addEventListener('scroll', debouncedActiveLink);

// ============================================
// EASTER EGG - CONSOLE MESSAGE
// ============================================
console.log('%c Oliveira & Associados Advogados ', 'background: #1a3a52; color: #d4af37; font-size: 20px; padding: 10px;');
console.log('%c Desenvolvido com dedicação | 2024 ', 'background: #d4af37; color: #1a3a52; font-size: 12px; padding: 5px;');

// ============================================
// BARRA DE URGÊNCIA
// ============================================
const urgencyBar = document.getElementById('urgency-bar');
const urgencyClose = document.getElementById('urgency-bar-close');
const header = document.getElementById('header');
const heroSection = document.getElementById('home');

if (urgencyClose) {
    urgencyClose.addEventListener('click', () => {
        urgencyBar.classList.add('hidden');
        header.classList.add('urgency-hidden');
        heroSection.classList.add('urgency-hidden');
    });
}

// ============================================
// NOTIFICAÇÕES DE PROVA SOCIAL
// ============================================
const socialProof = document.getElementById('social-proof');
const socialProofData = [
    { nome: 'Maria S.', cidade: 'São Paulo', acao: 'agendou uma consulta', tempo: 'há 3 minutos' },
    { nome: 'Carlos R.', cidade: 'Campinas', acao: 'agendou uma consulta trabalhista', tempo: 'há 7 minutos' },
    { nome: 'Ana P.', cidade: 'Santos', acao: 'iniciou um processo de divórcio', tempo: 'há 12 minutos' },
    { nome: 'Roberto M.', cidade: 'Guarulhos', acao: 'solicitou análise empresarial', tempo: 'há 18 minutos' },
    { nome: 'Juliana F.', cidade: 'Osasco', acao: 'agendou consulta sobre inventário', tempo: 'há 25 minutos' },
    { nome: 'Pedro L.', cidade: 'São Bernardo', acao: 'contratou defesa criminal', tempo: 'há 32 minutos' },
];

let socialIndex = 0;
let socialInterval = null;

function showSocialProof() {
    if (!socialProof) return;
    const data = socialProofData[socialIndex % socialProofData.length];
    socialProof.querySelector('.social-proof__text').innerHTML =
        `<strong>${data.nome}</strong> de ${data.cidade} ${data.acao}`;
    socialProof.querySelector('.social-proof__time').textContent = data.tempo;
    socialProof.classList.add('show');

    setTimeout(() => {
        socialProof.classList.remove('show');
    }, 5000);

    socialIndex++;
}

function startSocialProof() {
    const hour = new Date().getHours();
    const day = new Date().getDay();
    const isOnline = (day >= 1 && day <= 5 && hour >= 9 && hour < 18) ||
                     (day === 6 && hour >= 9 && hour < 13);
    if (!isOnline) return;

    setTimeout(() => {
        showSocialProof();
        socialInterval = setInterval(showSocialProof, 15000);
    }, 8000);
}

if (socialProof) {
    startSocialProof();
    socialProof.querySelector('.social-proof__close').addEventListener('click', () => {
        socialProof.classList.remove('show');
        clearInterval(socialInterval);
    });
}

// ============================================
// POP-UP EXIT INTENT
// ============================================
const exitPopup = document.getElementById('exit-popup');
const exitPopupClose = document.getElementById('exit-popup-close');
let exitPopupShown = false;
let exitPopupReady = false;
let hasScrolled = false;

setTimeout(() => { exitPopupReady = true; }, 45000);

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) hasScrolled = true;
}, { passive: true });

function showExitPopup() {
    if (exitPopupShown || !exitPopup || !exitPopupReady || !hasScrolled) return;
    exitPopup.classList.add('show');
    exitPopupShown = true;
}

document.addEventListener('mouseout', (e) => {
    if (e.clientY <= 0 && e.relatedTarget === null && !exitPopupShown) {
        showExitPopup();
    }
});

window.addEventListener('beforeunload', (e) => {
    if (!exitPopupShown && exitPopupReady && hasScrolled && exitPopup) {
        showExitPopup();
        e.preventDefault();
    }
});

if (exitPopupClose) {
    exitPopupClose.addEventListener('click', () => {
        exitPopup.classList.remove('show');
    });
}

if (exitPopup) {
    exitPopup.addEventListener('click', (e) => {
        if (e.target === exitPopup) {
            exitPopup.classList.remove('show');
        }
    });
}

// ============================================
// CHATBOT SIMULADO
// ============================================
const chatbot = {
    el: document.getElementById('chatbot'),
    body: document.getElementById('chatbot-body'),
    options: document.getElementById('chatbot-options'),
    closeBtn: document.getElementById('chatbot-close'),
    trigger: document.getElementById('chatbot-trigger'),
    whatsappBase: 'https://wa.me/5511987654321?text=',

    conversations: {
        start: {
            messages: [
                'Olá! 👋 Bem-vindo ao escritório Oliveira & Associados.',
                'Sou o assistente virtual e estou aqui para direcioná-lo. Como posso ajudar?'
            ],
            options: [
                { label: '📋 Tenho um problema jurídico', next: 'problema' },
                { label: '📅 Quero agendar uma consulta', next: 'agendar' },
                { label: '💰 Saber sobre honorários', next: 'honorarios' },
                { label: '📍 Localização e horário', next: 'localizacao' }
            ]
        },
        problema: {
            messages: [
                'Entendo! Podemos ajudá-lo. Em qual área se encaixa seu caso?'
            ],
            options: [
                { label: '👔 Trabalhista', next: 'whatsapp', msg: 'Olá! Preciso de ajuda com um caso trabalhista.' },
                { label: '👨‍👩‍👧 Família / Divórcio', next: 'whatsapp', msg: 'Olá! Preciso de ajuda com direito de família.' },
                { label: '🏢 Empresarial', next: 'whatsapp', msg: 'Olá! Preciso de assessoria empresarial.' },
                { label: '📝 Outra área', next: 'whatsapp', msg: 'Olá! Preciso de orientação jurídica.' }
            ]
        },
        agendar: {
            messages: [
                'Ótimo! Nossas consultas podem ser presenciais ou online.',
                'A primeira avaliação do caso é gratuita e sem compromisso. Vou te direcionar para nosso atendimento:'
            ],
            options: [
                { label: '✅ Agendar pelo WhatsApp', next: 'whatsapp', msg: 'Olá! Gostaria de agendar uma consulta.' }
            ]
        },
        honorarios: {
            messages: [
                'Trabalhamos com diferentes modalidades:',
                '• Honorários fixos\n• Honorários por hora\n• Honorários de êxito (você só paga se ganhar)',
                'A melhor forma de saber os valores é conversar com um de nossos advogados sobre seu caso específico.'
            ],
            options: [
                { label: '✅ Falar com advogado pelo WhatsApp', next: 'whatsapp', msg: 'Olá! Gostaria de saber sobre honorários.' },
                { label: '⬅️ Voltar ao início', next: 'start' }
            ]
        },
        localizacao: {
            messages: [
                '📍 Av. Paulista, 1000 - Conj. 501, São Paulo - SP',
                '🕐 Seg a Sex: 9h às 18h | Sáb: 9h às 13h',
                '📞 (11) 3456-7890 | 📱 (11) 98765-4321'
            ],
            options: [
                { label: '✅ Chamar no WhatsApp', next: 'whatsapp', msg: 'Olá! Gostaria de visitar o escritório.' },
                { label: '⬅️ Voltar ao início', next: 'start' }
            ]
        }
    },

    init() {
        if (!this.el) return;

        const hour = new Date().getHours();
        const day = new Date().getDay();
        this.isOnline = (day >= 1 && day <= 5 && hour >= 9 && hour < 18) ||
                        (day === 6 && hour >= 9 && hour < 13);

        const statusEl = this.el.querySelector('.chatbot__status');
        if (statusEl && !this.isOnline) {
            statusEl.innerHTML = '<span class="online-dot offline-dot"></span> Fora do horário';
        }

        this.closeBtn.addEventListener('click', () => this.close());
        this.trigger.addEventListener('click', () => this.open());

        if (this.isOnline) {
            setTimeout(() => this.open(), 10000);
        }
    },

    open() {
        this.el.classList.add('show');
        this.trigger.style.display = 'none';
        if (this.body.children.length === 0) {
            if (!this.isOnline) {
                this.addMessage('Olá! 👋 Estamos fora do horário de atendimento, mas você pode deixar sua mensagem.', 'bot');
                this.showOptions([
                    { label: '✅ Chamar no WhatsApp', next: 'whatsapp', msg: 'Olá! Gostaria de atendimento.' },
                    { label: '📋 Ver áreas de atuação', next: 'problema' }
                ]);
            } else {
                this.showConversation('start');
            }
        }
    },

    close() {
        this.el.classList.remove('show');
        this.trigger.style.display = 'flex';
    },

    showConversation(key) {
        const conv = this.conversations[key];
        if (!conv) return;

        this.options.innerHTML = '';
        this.showTyping();

        let delay = 800;
        conv.messages.forEach((msg, i) => {
            setTimeout(() => {
                this.removeTyping();
                this.addMessage(msg, 'bot');
                if (i < conv.messages.length - 1) this.showTyping();
                if (i === conv.messages.length - 1) {
                    setTimeout(() => this.showOptions(conv.options), 400);
                }
            }, delay);
            delay += 1200;
        });
    },

    addMessage(text, sender) {
        const div = document.createElement('div');
        div.className = `chatbot__msg chatbot__msg--${sender}`;
        div.textContent = text;
        this.body.appendChild(div);
        this.body.scrollTop = this.body.scrollHeight;
    },

    showTyping() {
        const div = document.createElement('div');
        div.className = 'chatbot__msg chatbot__msg--typing';
        div.id = 'chatbot-typing';
        div.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
        this.body.appendChild(div);
        this.body.scrollTop = this.body.scrollHeight;
    },

    removeTyping() {
        const typing = document.getElementById('chatbot-typing');
        if (typing) typing.remove();
    },

    showOptions(opts) {
        this.options.innerHTML = '';
        opts.forEach(opt => {
            if (opt.next === 'whatsapp') {
                const a = document.createElement('a');
                a.className = 'chatbot__whatsapp-btn';
                a.href = this.whatsappBase + encodeURIComponent(opt.msg);
                a.target = '_blank';
                a.rel = 'noopener';
                a.textContent = opt.label;
                this.options.appendChild(a);
            } else {
                const btn = document.createElement('button');
                btn.className = 'chatbot__option-btn';
                btn.textContent = opt.label;
                btn.addEventListener('click', () => {
                    this.addMessage(opt.label, 'user');
                    this.showConversation(opt.next);
                });
                this.options.appendChild(btn);
            }
        });
    }
};

chatbot.init();

// ============================================
// SELO ONLINE - VISIBILIDADE POR HORÁRIO
// ============================================
const onlineBadge = document.getElementById('online-badge');
if (onlineBadge) {
    const hour = new Date().getHours();
    const day = new Date().getDay();
    const isBusinessHour = (day >= 1 && day <= 5 && hour >= 9 && hour < 18) ||
                           (day === 6 && hour >= 9 && hour < 13);
    if (!isBusinessHour) {
        onlineBadge.style.display = 'none';
    }
}

// ============================================
// BANNER DE COOKIES (LGPD)
// ============================================
const cookieBanner = document.getElementById('cookie-banner');
const cookieAccept = document.getElementById('cookie-accept');
const cookieEssential = document.getElementById('cookie-essential');
const cookieReject = document.getElementById('cookie-reject');

function setCookieConsent(level) {
    localStorage.setItem('cookieConsent', level);
    localStorage.setItem('cookieConsentDate', new Date().toISOString());
    cookieBanner.classList.remove('show');
    const wFloat = document.getElementById('whatsapp-float');
    if (wFloat) wFloat.classList.remove('cookie-visible');
}

function checkCookieConsent() {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
        setTimeout(() => {
            cookieBanner.classList.add('show');
            const wFloat = document.getElementById('whatsapp-float');
            if (wFloat) wFloat.classList.add('cookie-visible');
        }, 2500);
    }
}

if (cookieAccept) {
    cookieAccept.addEventListener('click', () => setCookieConsent('all'));
}
if (cookieEssential) {
    cookieEssential.addEventListener('click', () => setCookieConsent('essential'));
}
if (cookieReject) {
    cookieReject.addEventListener('click', () => setCookieConsent('rejected'));
}

checkCookieConsent();

// ============================================
// INICIALIZAÇÃO FINAL
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('Landing Page carregada com sucesso!');
    document.body.classList.add('loaded');
});

// ============================================
// MODO OFFLINE (Service Worker - Opcional)
// ============================================
/*
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
        .then(registration => {
            console.log('Service Worker registrado:', registration);
        })
        .catch(error => {
            console.log('Erro ao registrar Service Worker:', error);
        });
}
*/

// ============================================
// ACESSIBILIDADE - NAVEGAÇÃO POR TECLADO
// ============================================
document.addEventListener('keydown', (e) => {
    // ESC fecha o menu mobile
    if (e.key === 'Escape' && navMenu.classList.contains('show-menu')) {
        navMenu.classList.remove('show-menu');
        document.body.style.overflow = 'auto';
    }

    // ENTER ou ESPAÇO no FAQ
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('faq__question')) {
        e.preventDefault();
        e.target.click();
    }
});

// ============================================
// DETECÇÃO DE DARK MODE DO SISTEMA
// ============================================
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    console.log('Modo escuro detectado no sistema');
    // EDITÁVEL: Adicione lógica para modo escuro se desejar
}

// ============================================
// FIM DO SCRIPT
// ============================================