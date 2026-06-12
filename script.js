/**
 * Norte-CyberSecurity - Core Frontend Engine
 * Desenvolvido com foco em Performance, Acessibilidade e Clean Code.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. MENU RESPONSIVO MOBILE
    // ==========================================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Bloqueia scroll do body com menu aberto
        document.body.style.overflow = !isExpanded ? 'hidden' : 'initial';
    };

    menuToggle.addEventListener('click', toggleMenu);

    // Fecha o menu ao clicar em qualquer link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if(navMenu.classList.contains('active')) toggleMenu();
        });
    });


    // ==========================================
    // 2. SCROLL ANIMAÇÃO NATIVA (INTERSECTION OBSERVER)
    // ==========================================
    const animatedElements = document.querySelectorAll('.animate-hidden');

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-show');
                // Uma vez animado, remove a observação para otimizar performance
                scrollObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15, // Ativa quando 15% do elemento estiver visível
        rootMargin: "0px 0px -50px 0px"
    });

    animatedElements.forEach(el => scrollObserver.observe(el));


    // ==========================================
    // 3. MONITORAMENTO DE LINK ATIVO COM O SCROLL
    // ==========================================
    const sections = document.querySelectorAll('section');
    
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if(link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.5 });

    sections.forEach(section => navObserver.observe(section));


    // ==========================================
    // 4. WIDGET MODAL (SISTEMA DE LOGIN / DIRECIONAMENTO)
    // ==========================================
    const btnLogin = document.getElementById('btn-login');
    const loginModal = document.getElementById('login-modal');
    const closeModal = document.getElementById('close-modal');

    const openModal = () => {
        loginModal.classList.add('active');
        loginModal.setAttribute('aria-hidden', 'false');
        document.getElementById('modal-user').focus();
    };

    const handleCloseModal = () => {
        loginModal.classList.remove('active');
        loginModal.setAttribute('aria-hidden', 'true');
        btnLogin.focus();
    };

    btnLogin.addEventListener('click', openModal);
    closeModal.addEventListener('click', handleCloseModal);
    
    // Fecha clicando fora do card do modal
    loginModal.addEventListener('click', (e) => {
        if(e.target === loginModal) handleCloseModal();
    });

    // Fechar com a tecla ESC para acessibilidade
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && loginModal.classList.contains('active')) {
            handleCloseModal();
        }
    });


    // ==========================================
    // 5. VALIDAÇÃO ROBUSTA DE FORMULÁRIO DE CONTATO
    // ==========================================
    const form = document.getElementById('form-contato');

    const setError = (id, message) => {
        const errorSpan = document.getElementById(`error-${id}`);
        const input = document.getElementById(id);
        errorSpan.textContent = message;
        input.style.borderColor = message ? '#ff4a4a' : 'var(--glass-border)';
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        // Validação Nome
        if (nome.length < 3) {
            setError('nome', 'Por favor, insira seu nome completo.');
            isValid = false;
        } else {
            setError('nome', '');
        }

        // Validação Email (Regex de produção)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError('email', 'Insira um e-mail corporativo válido.');
            isValid = false;
        } else {
            setError('email', '');
        }

        // Validação Mensagem
        if (mensagem.length < 10) {
            setError('mensagem', 'O texto deve conter pelo menos 10 caracteres.');
            isValid = false;
        } else {
            setError('mensagem', '');
        }

        // Se passar em tudo, simula envio seguro
        if (isValid) {
            const btnSubmit = form.querySelector('button[type="submit"]');
            const originalText = btnSubmit.querySelector('.btn-text').textContent;
            
            btnSubmit.disabled = true;
            btnSubmit.querySelector('.btn-text').textContent = 'Criptografando & Enviando...';
            
            setTimeout(() => {
                alert('⚡ Conexão segura estabelecida! Seus dados foram enviados com sucesso. Nossa equipe entrará em contato.');
                form.reset();
                btnSubmit.disabled = false;
                btnSubmit.querySelector('.btn-text').textContent = originalText;
            }, 2000);
        }
    });
});