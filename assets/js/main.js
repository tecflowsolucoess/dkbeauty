document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================
       MENU E NAVEGAÇÃO
       ========================================== */
    const navbar = document.querySelector('.navbar');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    // Mudar navbar no scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Menu Mobile
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('ph-list');
                icon.classList.add('ph-x');
            } else {
                icon.classList.remove('ph-x');
                icon.classList.add('ph-list');
            }
        });
    }

    // Fechar menu mobile ao clicar em um link
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('ph-x');
                icon.classList.add('ph-list');
            }
        });
    });

    /* ==========================================
       SCROLL REVEAL ANIMATIONS
       ========================================== */
    const revealElements = document.querySelectorAll('.reveal');

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Parar de observar depois de revelar
                observer.unobserve(entry.target);
            }
        });
    };

    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* ==========================================
       CONTADORES ANIMADOS
       ========================================== */
    const counters = document.querySelectorAll('.counter-number');
    let countersStarted = false;

    const startCounters = () => {
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const duration = 2000; // 2 segundos
            const step = target / (duration / 16); // 60fps
            let current = 0;
            
            const isFloat = target % 1 !== 0;

            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.innerText = isFloat ? current.toFixed(1) : Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = isFloat ? target.toFixed(1) : target;
                }
            };
            updateCounter();
        });
    };

    // Observador específico para a seção de contadores
    const countersSection = document.getElementById('counters');
    if (countersSection) {
        const countersObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !countersStarted) {
                countersStarted = true;
                startCounters();
            }
        }, { threshold: 0.5 });
        countersObserver.observe(countersSection);
    }

    /* ==========================================
       PORTFÓLIO FILTROS
       ========================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remover classe active de todos botões
            filterBtns.forEach(b => b.classList.remove('active'));
            // Adicionar ao atual
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    /* ==========================================
       LIGHTBOX PORTFÓLIO
       ========================================== */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');

    if (lightbox && lightboxImg && lightboxClose) {
        portfolioItems.forEach(item => {
            item.addEventListener('click', () => {
                const imgSrc = item.querySelector('img').getAttribute('src');
                // Trocar para uma versão de maior resolução, se necessário. (Aqui usamos a mesma)
                lightboxImg.setAttribute('src', imgSrc);
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden'; // Impede scroll do body
            });
        });

        const closeLightbox = () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        };

        lightboxClose.addEventListener('click', closeLightbox);
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });
    }

    /* ==========================================
       SLIDER ANTES E DEPOIS
       ========================================== */
    const baSlider = document.getElementById('ba-slider');
    const baImgBeforeWrapper = document.getElementById('ba-img-before-wrapper');
    const baSliderHandle = document.getElementById('ba-slider-handle');

    if (baSlider && baImgBeforeWrapper && baSliderHandle) {
        let isDragging = false;

        const moveSlider = (x) => {
            const rect = baSlider.getBoundingClientRect();
            let position = ((x - rect.left) / rect.width) * 100;
            
            // Limitar entre 0 e 100
            position = Math.max(0, Math.min(position, 100));
            
            baImgBeforeWrapper.style.clipPath = `polygon(0 0, ${position}% 0, ${position}% 100%, 0 100%)`;
            baSliderHandle.style.left = position + '%';
        };

        // Mouse events
        baSliderHandle.addEventListener('mousedown', (e) => {
            isDragging = true;
            e.preventDefault(); // Prevenir comportamento padrão de arrastar
        });

        window.addEventListener('mouseup', () => {
            isDragging = false;
        });

        window.addEventListener('mousemove', (e) => {
            if (isDragging) {
                moveSlider(e.clientX);
            }
        });

        // Touch events para Mobile
        baSliderHandle.addEventListener('touchstart', (e) => {
            isDragging = true;
        }, {passive: true});

        window.addEventListener('touchend', () => {
            isDragging = false;
        });

        window.addEventListener('touchmove', (e) => {
            if (isDragging) {
                moveSlider(e.touches[0].clientX);
            }
        }, {passive: true});
        
        // Clicar no slider também move a alça
        baSlider.addEventListener('click', (e) => {
            moveSlider(e.clientX);
        });
    }

    /* ==========================================
       FAQ ACCORDION
       ========================================== */
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const isActive = question.classList.contains('active');
            
            // Fechar todos
            faqQuestions.forEach(q => {
                q.classList.remove('active');
                q.nextElementSibling.style.maxHeight = null;
            });

            // Se não estava ativo, abre
            if (!isActive) {
                question.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    /* ==========================================
       CARROSSEL FEEDBACKS (Botões)
       ========================================== */
    const feedbackCarousel = document.getElementById('feedback-carousel');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (feedbackCarousel && prevBtn && nextBtn) {
        const scrollAmount = 350; // Largura aproximada de um card + gap
        
        prevBtn.addEventListener('click', () => {
            feedbackCarousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
        
        nextBtn.addEventListener('click', () => {
            feedbackCarousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
    }

});
