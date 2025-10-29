// Configuración inicial
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Función principal de inicialización
function initializeApp() {
    setupNavigation();
    setupMobileMenu();
    setupScrollEffects();
    setupAnimations();
    setupQuiz();
    setupRegistrationForm();
    setupProductInteractions();
    setupHeroButtons();
    setupAuthSystem();
    setupProductFilters();
    setupProductModal();
    setupModalEventListeners();
    loadSavedTheme();
}

// Navegación suave y activación de enlaces
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    
    // Navegación suave
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Activación de enlaces según scroll
    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Configuración del menú móvil
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Animación de hamburguesa
            const bars = hamburger.querySelectorAll('.bar');
            bars.forEach((bar, index) => {
                if (hamburger.classList.contains('active')) {
                    if (index === 0) bar.style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                    if (index === 1) bar.style.opacity = '0';
                    if (index === 2) bar.style.transform = 'rotate(45deg) translate(-5px, -6px)';
                } else {
                    bar.style.transform = 'none';
                    bar.style.opacity = '1';
                }
            });
        });
        
        // Cerrar menú al hacer click en un enlace
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                
                const bars = hamburger.querySelectorAll('.bar');
                bars.forEach(bar => {
                    bar.style.transform = 'none';
                    bar.style.opacity = '1';
                });
                
                // También ocultar el área de usuario en móviles
                const userArea = document.querySelector('.user-area');
                if (userArea) {
                    userArea.classList.remove('mobile-visible');
                }
            });
        });
    }
}

// Efectos de scroll
function setupScrollEffects() {
    // Header con efecto de transparencia
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.backdropFilter = 'blur(15px)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        }
    });
    
    // Animaciones en scroll
    const animatedElements = document.querySelectorAll('.routine-card, .tip-card, .product-card, .influencer-card');
    
    const animationObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        animationObserver.observe(element);
    });
}

// Efectos adicionales para interactividad
function setupAnimations() {
    // Efecto de hover en las tarjetas de rutinas
    const routineCards = document.querySelectorAll('.routine-card');
    routineCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Efecto de hover en las tarjetas de tips
    const tipCards = document.querySelectorAll('.tip-card');
    tipCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.05)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Efecto de hover en las tarjetas de productos
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) rotate(1deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotate(0deg)';
        });
    });
    
    // Efecto de hover en las tarjetas de influencers
    const influencerCards = document.querySelectorAll('.influencer-card');
    influencerCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Efectos especiales en los botones de enlaces de influencers
    const linkButtons = document.querySelectorAll('.link-button');
    linkButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Botón CTA con efecto especial
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            const routinesSection = document.getElementById('routines');
            if (routinesSection) {
                routinesSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
    
    // Efecto de escritura para el título principal (opcional)
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        // Agregar efecto de brillo al título
        setInterval(() => {
            heroTitle.style.textShadow = '0 0 20px rgba(255, 182, 193, 0.5)';
            setTimeout(() => {
                heroTitle.style.textShadow = 'none';
            }, 1000);
        }, 3000);
    }
}

// Funciones de utilidad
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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Optimización de scroll con throttle
window.addEventListener('scroll', throttle(function() {
    // Efectos adicionales de scroll pueden ir aquí
}, 16));

// Manejo de errores global
window.addEventListener('error', function(e) {
    console.error('Error en la aplicación:', e.error);
});

// Funciones adicionales para mejorar la experiencia
function addSparkleEffect() {
    // Crear efecto de brillo ocasional en elementos
    const sparkleElements = document.querySelectorAll('.routine-icon, .tip-icon, .product-placeholder');
    
    sparkleElements.forEach(element => {
        setInterval(() => {
            element.style.transform = 'scale(1.1)';
            element.style.filter = 'brightness(1.2)';
            setTimeout(() => {
                element.style.transform = 'scale(1)';
                element.style.filter = 'brightness(1)';
            }, 500);
        }, Math.random() * 5000 + 3000);
    });
}

// Inicializar efectos adicionales
setTimeout(addSparkleEffect, 2000);

// Quiz de tipo de piel
function setupQuiz() {
    const questions = document.querySelectorAll('.question');
    const progressFill = document.getElementById('progressFill');
    const currentQuestionSpan = document.getElementById('currentQuestion');
    const totalQuestions = questions.length;
    const quizResult = document.getElementById('quizResult');
    const quizContent = document.getElementById('quizContent');
    
    let currentQuestion = 0;
    let answers = {};
    
    // Configurar eventos para las opciones
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const question = this.closest('.question');
            const questionNum = question.dataset.question;
            const value = this.dataset.value;
            
            // Remover selección anterior
            question.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
            
            // Seleccionar opción actual
            this.classList.add('selected');
            
            // Guardar respuesta
            answers[questionNum] = value;
            
            // Avanzar a la siguiente pregunta después de un breve delay
            setTimeout(() => {
                nextQuestion();
            }, 500);
        });
    });
    
    function nextQuestion() {
        if (currentQuestion < totalQuestions - 1) {
            // Ocultar pregunta actual
            questions[currentQuestion].classList.remove('active');
            
            // Mostrar siguiente pregunta
            currentQuestion++;
            questions[currentQuestion].classList.add('active');
            
            // Actualizar progreso
            updateProgress();
        } else {
            // Mostrar resultado
            showResult();
        }
    }
    
    function updateProgress() {
        const progress = ((currentQuestion + 1) / totalQuestions) * 100;
        progressFill.style.width = progress + '%';
        currentQuestionSpan.textContent = currentQuestion + 1;
    }
    
    function showResult() {
        // Calcular tipo de piel basado en respuestas
        const skinType = calculateSkinType(answers);
        
        // Ocultar quiz y mostrar resultado
        quizContent.style.display = 'none';
        quizResult.style.display = 'block';
        
        // Actualizar contenido del resultado
        updateResultContent(skinType);
        
        // Configurar botón de ver rutina
        document.getElementById('viewRoutineBtn').addEventListener('click', function() {
            document.getElementById('routines').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    }
    
    function calculateSkinType(answers) {
        const counts = { dry: 0, oily: 0, combination: 0, sensitive: 0 };
        
        Object.values(answers).forEach(answer => {
            counts[answer]++;
        });
        
        // Encontrar el tipo con más respuestas
        return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
    }
    
    function updateResultContent(skinType) {
        const resultIcon = document.getElementById('resultIcon');
        const resultTitle = document.getElementById('resultTitle');
        const resultDescription = document.getElementById('resultDescription');
        
        const skinTypeData = {
            dry: {
                icon: '🌹',
                title: 'Tu tipo de piel es: Piel Seca',
                description: 'Tu piel necesita hidratación intensa y productos suaves que nutran profundamente. Busca ingredientes como ácido hialurónico, ceramidas y aceites naturales.'
            },
            oily: {
                icon: '🌿',
                title: 'Tu tipo de piel es: Piel Grasa',
                description: 'Tu piel produce exceso de sebo y necesita productos que controlen la grasa sin resecar. Busca ingredientes como ácido salicílico, niacinamida y arcillas.'
            },
            combination: {
                icon: '🌸',
                title: 'Tu tipo de piel es: Piel Mixta',
                description: 'Tu piel tiene diferentes necesidades en distintas zonas. Necesitas productos que equilibren la grasa en la zona T mientras hidratan las mejillas.'
            },
            sensitive: {
                icon: '🌼',
                title: 'Tu tipo de piel es: Piel Sensible',
                description: 'Tu piel reacciona fácilmente a productos y factores externos. Necesitas productos hipoalergénicos con ingredientes calmantes como aloe vera y camomila.'
            }
        };
        
        const data = skinTypeData[skinType];
        resultIcon.textContent = data.icon;
        resultTitle.textContent = data.title;
        resultDescription.textContent = data.description;
    }
}

// Formulario de registro mejorado
function setupRegistrationForm() {
    const form = document.getElementById('registrationForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener datos del formulario
            const formData = new FormData(form);
            const userData = {
                name: formData.get('userName'),
                email: formData.get('userEmail'),
                age: formData.get('userAge'),
                skinType: formData.get('skinType'),
                newsletter: formData.get('newsletter') === 'on'
            };
            
            // Simular envío de datos
            submitRegistration(userData);
        });
    }
    
    // Configurar botones de redes sociales
    document.querySelectorAll('.social-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const provider = this.classList.contains('google-btn') ? 'Google' : 'Facebook';
            showMessage(`Registro con ${provider} no disponible en la demo`, 'info');
        });
    });
}

// Esta función se reemplazó más abajo con funcionalidad de auto-login

function showMessage(message, type = 'info') {
    // Crear elemento de mensaje
    const messageEl = document.createElement('div');
    messageEl.className = `message message-${type}`;
    messageEl.innerHTML = `
        <div class="message-content">
            <span class="message-icon">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
            <span class="message-text">${message}</span>
        </div>
    `;
    
    // Agregar estilos
    messageEl.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    
    // Agregar al DOM
    document.body.appendChild(messageEl);
    
    // Remover después de 4 segundos
    setTimeout(() => {
        messageEl.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.parentNode.removeChild(messageEl);
            }
        }, 300);
    }, 4000);
}

// Agregar animaciones CSS para mensajes
const messageStyles = document.createElement('style');
messageStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .message-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .message-icon {
        font-size: 1.2rem;
    }
    
    .message-text {
        font-weight: 500;
    }
`;
document.head.appendChild(messageStyles);

// Configurar botones del hero
function setupHeroButtons() {
    const primaryBtn = document.querySelector('.cta-button.primary');
    const secondaryBtn = document.querySelector('.cta-button.secondary');
    
    if (primaryBtn) {
        primaryBtn.addEventListener('click', function() {
            document.getElementById('quiz').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    }
    
    if (secondaryBtn) {
        secondaryBtn.addEventListener('click', function() {
            document.getElementById('routines').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    }
}

// Interacciones de productos
function setupProductInteractions() {
    // Configurar botones de favoritos
    document.querySelectorAll('.add-to-favorites').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.dataset.product;
            toggleFavorite(this, productId);
        });
    });
    
    // Cargar favoritos guardados
    loadFavorites();
}

function toggleFavorite(button, productId) {
    const isFavorited = button.classList.contains('favorited');
    const favorites = getFavorites();
    
    if (isFavorited) {
        // Remover de favoritos
        button.classList.remove('favorited');
        button.querySelector('.text').textContent = 'Agregar a favoritos';
        button.querySelector('.heart').textContent = '🤍';
        
        // Remover del array
        const index = favorites.indexOf(productId);
        if (index > -1) {
            favorites.splice(index, 1);
        }
        
        showMessage('Producto removido de favoritos', 'info');
    } else {
        // Agregar a favoritos
        button.classList.add('favorited');
        button.querySelector('.text').textContent = 'En favoritos';
        button.querySelector('.heart').textContent = '❤️';
        
        // Agregar al array
        if (!favorites.includes(productId)) {
            favorites.push(productId);
        }
        
        showMessage('¡Producto agregado a favoritos!', 'success');
    }
    
    // Guardar en localStorage
    localStorage.setItem('glowCareFavorites', JSON.stringify(favorites));
}

function getFavorites() {
    const stored = localStorage.getItem('glowCareFavorites');
    return stored ? JSON.parse(stored) : [];
}

function loadFavorites() {
    const favorites = getFavorites();
    
    favorites.forEach(productId => {
        const button = document.querySelector(`[data-product="${productId}"]`);
        if (button) {
            button.classList.add('favorited');
            button.querySelector('.text').textContent = 'En favoritos';
            button.querySelector('.heart').textContent = '❤️';
        }
    });
}

// Mejorar animaciones de productos
function enhanceProductAnimations() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        // Efecto de hover mejorado
        card.addEventListener('mouseenter', function() {
            const badge = this.querySelector('.product-badge');
            if (badge) {
                badge.style.transform = 'scale(1.1) rotate(-5deg)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const badge = this.querySelector('.product-badge');
            if (badge) {
                badge.style.transform = 'scale(1) rotate(0deg)';
            }
        });
        
        // Efecto de click en la imagen
        const productImage = card.querySelector('.product-image');
        if (productImage) {
            productImage.addEventListener('click', function() {
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
                
                // Mostrar modal de producto (simulado)
                const productName = card.querySelector('h3').textContent;
                showMessage(`Ver detalles de: ${productName}`, 'info');
            });
        }
    });
}

// Inicializar animaciones mejoradas después de un delay
setTimeout(enhanceProductAnimations, 1000);

// Contador de favoritos en tiempo real
function updateFavoritesCounter() {
    const favorites = getFavorites();
    const counter = document.getElementById('favoritesCounter');
    
    if (counter) {
        counter.textContent = favorites.length;
        counter.style.display = favorites.length > 0 ? 'inline' : 'none';
    }
}

// Actualizar contador cada vez que cambian los favoritos
document.addEventListener('click', function(e) {
    if (e.target.closest('.add-to-favorites')) {
        setTimeout(updateFavoritesCounter, 100);
    }
});

// Sistema de Autenticación
function setupAuthSystem() {
    // Elementos del DOM
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const loginModal = document.getElementById('loginModal');
    const closeLoginModal = document.getElementById('closeLoginModal');
    const loginForm = document.getElementById('loginForm');
    const authButtons = document.getElementById('authButtons');
    const userProfile = document.getElementById('userProfile');
    const logoutBtn = document.getElementById('logoutBtn');
    const switchToRegister = document.getElementById('switchToRegister');
    
    // Verificar si hay usuario logueado al cargar
    checkAuthStatus();
    
    // Event listeners
    if (loginBtn) {
        loginBtn.addEventListener('click', () => showLoginModal());
    }
    
    if (registerBtn) {
        registerBtn.addEventListener('click', () => {
            // Scroll al formulario de registro
            document.getElementById('registration').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    }
    
    if (closeLoginModal) {
        closeLoginModal.addEventListener('click', () => hideLoginModal());
    }
    
    if (loginModal) {
        loginModal.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                hideLoginModal();
            }
        });
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    if (switchToRegister) {
        switchToRegister.addEventListener('click', (e) => {
            e.preventDefault();
            hideLoginModal();
            setTimeout(() => {
                document.getElementById('registration').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }, 300);
        });
    }
    
    // Configurar botones sociales del modal
    document.getElementById('googleLogin')?.addEventListener('click', () => {
        showMessage('Login con Google no disponible en la demo', 'info');
    });
    
    document.getElementById('facebookLogin')?.addEventListener('click', () => {
        showMessage('Login con Facebook no disponible en la demo', 'info');
    });
    
    // Configurar dropdown de usuario
    setupUserDropdown();
}

function showLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Focus en el primer input
        setTimeout(() => {
            document.getElementById('loginEmail')?.focus();
        }, 100);
    }
}

function hideLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Limpiar formulario
        document.getElementById('loginForm')?.reset();
    }
}

function handleLogin(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    const rememberMe = formData.get('rememberMe') === 'on';
    
    // Validación básica
    if (!email || !password) {
        showMessage('Por favor completa todos los campos', 'error');
        return;
    }
    
    // Mostrar estado de carga
    const submitBtn = document.querySelector('.login-submit-btn');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<span>Iniciando sesión...</span>';
    submitBtn.disabled = true;
    
    // Simular llamada a API
    setTimeout(() => {
        // Restaurar botón
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Simular login exitoso
        const userData = {
            name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
            email: email,
            skinType: 'Piel Mixta', // Por defecto
            avatar: '👤',
            loginTime: new Date().toISOString(),
            rememberMe: rememberMe
        };
        
        // Guardar datos del usuario
        if (rememberMe) {
            localStorage.setItem('glowCareAuth', JSON.stringify(userData));
        } else {
            sessionStorage.setItem('glowCareAuth', JSON.stringify(userData));
        }
        
        // Actualizar UI
        updateAuthUI(userData);
        
        // Cerrar modal
        hideLoginModal();
        
        // Mostrar mensaje de bienvenida
        showMessage(`¡Bienvenida, ${userData.name}! 🌸`, 'success');
        
    }, 2000);
}

function handleLogout() {
    // Limpiar datos de autenticación
    localStorage.removeItem('glowCareAuth');
    sessionStorage.removeItem('glowCareAuth');
    
    // Actualizar UI
    updateAuthUI(null);
    
    // Mostrar mensaje
    showMessage('Sesión cerrada correctamente', 'info');
}

function checkAuthStatus() {
    // Verificar en localStorage y sessionStorage
    const authData = localStorage.getItem('glowCareAuth') || sessionStorage.getItem('glowCareAuth');
    
    if (authData) {
        try {
            const userData = JSON.parse(authData);
            updateAuthUI(userData);
        } catch (error) {
            console.error('Error parsing auth data:', error);
            // Limpiar datos corruptos
            localStorage.removeItem('glowCareAuth');
            sessionStorage.removeItem('glowCareAuth');
        }
    }
}

function updateAuthUI(userData) {
    const authButtons = document.getElementById('authButtons');
    const userProfile = document.getElementById('userProfile');
    const userName = document.getElementById('userName');
    const userType = document.getElementById('userType');
    const userAvatar = document.getElementById('userAvatar');
    const favoritesCount = document.getElementById('favoritesCount');
    
    if (userData) {
        // Usuario logueado
        if (authButtons) authButtons.style.display = 'none';
        if (userProfile) userProfile.style.display = 'block';
        
        if (userName) userName.textContent = userData.name;
        if (userType) userType.textContent = userData.skinType;
        if (userAvatar) userAvatar.textContent = userData.avatar;
        
        // Actualizar contador de favoritos
        updateFavoritesCounter();
        
        // Si el usuario se registró desde el formulario, usar esos datos
        const registeredUser = localStorage.getItem('glowCareUser');
        if (registeredUser) {
            try {
                const regData = JSON.parse(registeredUser);
                if (userName) userName.textContent = regData.name;
                if (userType && regData.skinType) {
                    const skinTypeNames = {
                        'dry': 'Piel Seca',
                        'oily': 'Piel Grasa',
                        'combination': 'Piel Mixta',
                        'sensitive': 'Piel Sensible'
                    };
                    userType.textContent = skinTypeNames[regData.skinType] || regData.skinType;
                }
            } catch (error) {
                console.error('Error parsing registered user data:', error);
            }
        }
        
    } else {
        // Usuario no logueado
        if (authButtons) authButtons.style.display = 'flex';
        if (userProfile) userProfile.style.display = 'none';
    }
}

function setupUserDropdown() {
    const profileBtn = document.getElementById('profileBtn');
    const favoritesBtn = document.getElementById('favoritesBtn');
    const settingsBtn = document.getElementById('settingsBtn');
    
    if (profileBtn) {
        profileBtn.addEventListener('click', () => {
            showProfileModal();
        });
    }
    
    if (favoritesBtn) {
        favoritesBtn.addEventListener('click', () => {
            showFavoritesModal();
        });
    }
    
    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            showSettingsModal();
        });
    }
}

// Actualizar contador de favoritos mejorado
function updateFavoritesCounter() {
    const favorites = getFavorites();
    const counter = document.getElementById('favoritesCount');
    
    if (counter) {
        counter.textContent = favorites.length;
        counter.style.display = favorites.length > 0 ? 'flex' : 'none';
    }
}

// Modificar la función de registro para actualizar la UI de auth
function submitRegistration(userData) {
    // Mostrar estado de carga
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<span>Registrando...</span>';
    submitBtn.disabled = true;
    
    // Simular llamada a API
    setTimeout(() => {
        // Restaurar botón
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Mostrar mensaje de éxito
        showMessage('¡Registro exitoso! Ya puedes iniciar sesión.', 'success');
        
        // Limpiar formulario
        document.getElementById('registrationForm').reset();
        
        // Guardar datos en localStorage para demo
        localStorage.setItem('glowCareUser', JSON.stringify(userData));
        
        // Auto-login después del registro
        const authData = {
            name: userData.name,
            email: userData.email,
            skinType: userData.skinType ? 
                ({'dry': 'Piel Seca', 'oily': 'Piel Grasa', 'combination': 'Piel Mixta', 'sensitive': 'Piel Sensible'}[userData.skinType] || userData.skinType) 
                : 'Piel Mixta',
            avatar: '👤',
            loginTime: new Date().toISOString(),
            rememberMe: true
        };
        
        localStorage.setItem('glowCareAuth', JSON.stringify(authData));
        updateAuthUI(authData);
        
        setTimeout(() => {
            showMessage(`¡Bienvenida, ${userData.name}! 🌸`, 'success');
        }, 1000);
        
    }, 2000);
}

// Sistema de filtros de productos
function setupProductFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Actualizar botones activos
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filtrar productos
            productCards.forEach(card => {
                const category = card.dataset.category;
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Sistema de modal de productos
function setupProductModal() {
    const productCards = document.querySelectorAll('.product-card');
    const productModal = document.getElementById('productModal');
    const closeProductModal = document.getElementById('closeProductModal');
    
    // Agregar click listeners a todas las tarjetas de productos
    productCards.forEach(card => {
        // Click en la imagen del producto
        const productImage = card.querySelector('.product-image');
        if (productImage) {
            productImage.addEventListener('click', function() {
                const productData = extractProductData(card);
                showProductModal(productData);
            });
        }
        
        // Click en el título del producto
        const productTitle = card.querySelector('h3');
        if (productTitle) {
            productTitle.addEventListener('click', function() {
                const productData = extractProductData(card);
                showProductModal(productData);
            });
            productTitle.style.cursor = 'pointer';
        }
    });
    
    // Cerrar modal
    if (closeProductModal) {
        closeProductModal.addEventListener('click', hideProductModal);
    }
    
    if (productModal) {
        productModal.addEventListener('click', function(e) {
            if (e.target === productModal) {
                hideProductModal();
            }
        });
    }
    
    // Setup tabs
    setupProductTabs();
}

function extractProductData(card) {
    const productId = card.querySelector('.add-to-favorites').dataset.product;
    const name = card.querySelector('h3').textContent;
    const description = card.querySelector('.product-description').textContent;
    const rating = card.querySelector('.product-rating').textContent;
    const currentPrice = card.querySelector('.current-price').textContent;
    const originalPrice = card.querySelector('.original-price')?.textContent || '';
    const imageElement = card.querySelector('.product-photo');
    const image = imageElement ? imageElement.src : '';
    const badge = card.querySelector('.product-badge')?.textContent || '';
    const category = card.dataset.category;
    
    return {
        id: productId,
        name,
        description,
        rating,
        currentPrice,
        originalPrice,
        image,
        badge,
        category,
        ...getDetailedProductInfo(productId)
    };
}

function getDetailedProductInfo(productId) {
    // Base de datos simulada de productos con información detallada
    const productDatabase = {
        'hidratante': {
            ingredients: [
                { name: 'Ácido Hialurónico', benefit: 'Hidratación profunda' },
                { name: 'Vitamina E', benefit: 'Protección antioxidante' },
                { name: 'Ceramidas', benefit: 'Fortalece la barrera cutánea' },
                { name: 'Glicerina', benefit: 'Retiene la humedad' }
            ],
            inci: 'Aqua, Sodium Hyaluronate, Tocopherol, Ceramide NP, Glycerin, Dimethicone, Carbomer, Phenoxyethanol, Ethylhexylglycerin',
            usage: [
                'Limpia tu rostro con tu limpiador habitual',
                'Aplica una pequeña cantidad sobre piel húmeda',
                'Masajea suavemente hasta absorción completa',
                'Usa mañana y noche para mejores resultados'
            ],
            tips: [
                'Aplica sobre piel ligeramente húmeda para mejor absorción',
                'Perfecto como base para maquillaje',
                'Combina con serum de vitamina C por las mañanas'
            ],
            benefits: [
                { icon: '💧', title: 'Hidratación 24h', desc: 'Mantiene la piel hidratada todo el día' },
                { icon: '🛡️', title: 'Protección Antioxidante', desc: 'Protege contra radicales libres' },
                { icon: '✨', title: 'Piel Más Suave', desc: 'Mejora la textura y suavidad' }
            ],
            skinTypes: ['Piel Seca', 'Piel Mixta', 'Piel Sensible'],
            reviews: [
                { name: 'María G.', rating: 5, text: '¡Increíble! Mi piel nunca había estado tan hidratada. Lo uso hace 3 meses y la diferencia es notable.', date: '2024-01-15', avatar: 'M' },
                { name: 'Ana L.', rating: 5, text: 'Perfecto para mi piel seca. Se absorbe rápido y no deja sensación grasa. Muy recomendado.', date: '2024-01-10', avatar: 'A' },
                { name: 'Carmen R.', rating: 4, text: 'Buen producto, aunque esperaba un poco más de hidratación. Aún así lo seguiré usando.', date: '2024-01-08', avatar: 'C' }
            ]
        },
        'limpiador': {
            ingredients: [
                { name: 'Extracto de Aloe Vera', benefit: 'Calma e hidrata' },
                { name: 'Camomila', benefit: 'Propiedades antiinflamatorias' },
                { name: 'Glicerina Vegetal', benefit: 'Mantiene la hidratación' },
                { name: 'Betaína', benefit: 'Limpieza suave' }
            ],
            inci: 'Aqua, Aloe Barbadensis Leaf Extract, Chamomilla Recutita Extract, Glycerin, Betaine, Coco-Glucoside, Sodium Cocoyl Glutamate',
            usage: [
                'Humedece tu rostro con agua tibia',
                'Aplica una pequeña cantidad en tus manos',
                'Masajea suavemente en movimientos circulares',
                'Enjuaga abundantemente con agua tibia'
            ],
            tips: [
                'Ideal para usar mañana y noche',
                'No necesitas usar mucha cantidad',
                'Perfecto para remover maquillaje ligero'
            ],
            benefits: [
                { icon: '🌿', title: 'Limpieza Natural', desc: 'Ingredientes 100% naturales' },
                { icon: '😌', title: 'Calma la Piel', desc: 'Reduce irritación y enrojecimiento' },
                { icon: '💚', title: 'Eco-Friendly', desc: 'Fórmula biodegradable' }
            ],
            skinTypes: ['Piel Sensible', 'Piel Seca', 'Piel Normal'],
            reviews: [
                { name: 'Laura M.', rating: 5, text: 'El mejor limpiador que he probado. Mi piel sensible lo tolera perfectamente.', date: '2024-01-12', avatar: 'L' },
                { name: 'Sofia P.', rating: 5, text: 'Deja la piel súper suave y limpia sin resecar. Huele divino también.', date: '2024-01-09', avatar: 'S' }
            ]
        },
        'protector': {
            ingredients: [
                { name: 'Óxido de Zinc', benefit: 'Protección UV física' },
                { name: 'Dióxido de Titanio', benefit: 'Filtro solar mineral' },
                { name: 'Ácido Hialurónico', benefit: 'Hidratación' },
                { name: 'Vitamina E', benefit: 'Antioxidante' }
            ],
            inci: 'Aqua, Zinc Oxide, Titanium Dioxide, Sodium Hyaluronate, Tocopherol, Dimethicone, Glycerin, Silica',
            usage: [
                'Aplica como último paso de tu rutina matutina',
                'Usa cantidad generosa en rostro y cuello',
                'Reaplicar cada 2-3 horas si estás al sol',
                'Espera 15 minutos antes de la exposición solar'
            ],
            tips: [
                'Úsalo todos los días, incluso en días nublados',
                'Perfecto como base de maquillaje',
                'Resistente al agua por 80 minutos'
            ],
            benefits: [
                { icon: '☀️', title: 'SPF 50+', desc: 'Máxima protección solar' },
                { icon: '🌊', title: 'Resistente al Agua', desc: 'Ideal para actividades acuáticas' },
                { icon: '✨', title: 'Acabado Mate', desc: 'Sin brillo ni residuos blancos' }
            ],
            skinTypes: ['Todo Tipo de Piel', 'Piel Grasa', 'Piel Mixta'],
            reviews: [
                { name: 'Patricia V.', rating: 5, text: 'Excelente protección y no deja la piel grasa. Lo uso todos los días.', date: '2024-01-14', avatar: 'P' },
                { name: 'Isabel C.', rating: 4, text: 'Muy buen protector, aunque a veces cuesta un poco extenderlo.', date: '2024-01-11', avatar: 'I' }
            ]
        },
        'serum': {
            ingredients: [
                { name: 'Vitamina C Pura (20%)', benefit: 'Antioxidante potente' },
                { name: 'Vitamina E', benefit: 'Estabiliza la vitamina C' },
                { name: 'Ácido Ferúlico', benefit: 'Potencia los antioxidantes' },
                { name: 'Ácido Hialurónico', benefit: 'Hidratación' }
            ],
            inci: 'Aqua, L-Ascorbic Acid, Tocopherol, Ferulic Acid, Sodium Hyaluronate, Propylene Glycol, Phenoxyethanol',
            usage: [
                'Aplica sobre piel limpia por las mañanas',
                'Usa 2-3 gotas en rostro y cuello',
                'Espera absorción antes del siguiente producto',
                'Siempre usar protector solar después'
            ],
            tips: [
                'Comienza usándolo día por medio',
                'Guárdalo en lugar fresco y oscuro',
                'Combina con vitamina E para mayor estabilidad'
            ],
            benefits: [
                { icon: '✨', title: 'Luminosidad Instantánea', desc: 'Piel más radiante desde el primer uso' },
                { icon: '🛡️', title: 'Anti-Edad', desc: 'Reduce líneas finas y arrugas' },
                { icon: '🌟', title: 'Unifica el Tono', desc: 'Reduce manchas y marcas' }
            ],
            skinTypes: ['Piel Normal', 'Piel Mixta', 'Piel Madura'],
            reviews: [
                { name: 'Valentina S.', rating: 5, text: 'Mi piel luce increíble desde que uso este serum. Vale cada peso.', date: '2024-01-13', avatar: 'V' },
                { name: 'Gabriela T.', rating: 5, text: 'Resultados visibles en 2 semanas. Mi piel está más luminosa y uniforme.', date: '2024-01-07', avatar: 'G' }
            ]
        },
        'crema-nocturna': {
            ingredients: [
                { name: 'Retinol (0.5%)', benefit: 'Renovación celular' },
                { name: 'Péptidos', benefit: 'Estimula colágeno' },
                { name: 'Niacinamida', benefit: 'Mejora textura' },
                { name: 'Manteca de Karité', benefit: 'Nutrición profunda' }
            ],
            inci: 'Aqua, Retinol, Palmitoyl Pentapeptide-4, Niacinamide, Butyrospermum Parkii Butter, Squalane, Glycerin',
            usage: [
                'Aplica solo por las noches sobre piel limpia',
                'Usa una pequeña cantidad en rostro y cuello',
                'Evita el contorno de ojos',
                'Siempre usar protector solar al día siguiente'
            ],
            tips: [
                'Comienza usándola 2-3 veces por semana',
                'No mezcles con vitamina C',
                'Puede causar descamación inicial (es normal)'
            ],
            benefits: [
                { icon: '🌙', title: 'Renovación Nocturna', desc: 'Repara la piel mientras duermes' },
                { icon: '⏰', title: 'Anti-Edad', desc: 'Reduce arrugas y líneas de expresión' },
                { icon: '✨', title: 'Textura Mejorada', desc: 'Piel más suave y uniforme' }
            ],
            skinTypes: ['Piel Madura', 'Piel Normal', 'Piel Mixta'],
            reviews: [
                { name: 'Elena R.', rating: 5, text: 'Después de 6 semanas veo una gran diferencia en mis líneas de expresión.', date: '2024-01-16', avatar: 'E' },
                { name: 'Mónica F.', rating: 4, text: 'Muy buena crema, aunque al principio me causó un poco de irritación.', date: '2024-01-12', avatar: 'M' }
            ]
        },
        'serum-hialuronico': {
            ingredients: [
                { name: 'Ácido Hialurónico (3 pesos moleculares)', benefit: 'Hidratación multicapa' },
                { name: 'Vitamina B5', benefit: 'Calma y repara' },
                { name: 'Aloe Vera', benefit: 'Efecto refrescante' },
                { name: 'Glicerina', benefit: 'Retiene humedad' }
            ],
            inci: 'Aqua, Sodium Hyaluronate, Hydrolyzed Hyaluronic Acid, Panthenol, Aloe Barbadensis Leaf Extract, Glycerin',
            usage: [
                'Aplica sobre piel limpia y húmeda',
                'Usa 2-3 gotas mañana y noche',
                'Sigue con tu hidratante habitual',
                'Perfecto bajo maquillaje'
            ],
            tips: [
                'Aplica sobre piel húmeda para mejor absorción',
                'Se puede usar con cualquier otro producto',
                'Ideal para todas las edades'
            ],
            benefits: [
                { icon: '💧', title: 'Hidratación Instantánea', desc: 'Efecto inmediato y duradero' },
                { icon: '🔄', title: 'Efecto Relleno', desc: 'Disminuye líneas finas' },
                { icon: '🌿', title: '100% Natural', desc: 'Ingredientes de origen natural' }
            ],
            skinTypes: ['Todo Tipo de Piel', 'Piel Deshidratada', 'Piel Sensible'],
            reviews: [
                { name: 'Andrea M.', rating: 5, text: 'Mi piel se ve más rellena y jugosa. Lo amo!', date: '2024-01-14', avatar: 'A' },
                { name: 'Carla S.', rating: 5, text: 'Textura perfecta, se absorbe súper rápido y funciona genial.', date: '2024-01-10', avatar: 'C' }
            ]
        },
        'tonico': {
            ingredients: [
                { name: 'Agua de Rosas', benefit: 'Calma y tonifica' },
                { name: 'Niacinamida (5%)', benefit: 'Minimiza poros' },
                { name: 'Ácido Láctico', benefit: 'Exfoliación suave' },
                { name: 'Extracto de Hamamelis', benefit: 'Astringente natural' }
            ],
            inci: 'Rosa Damascena Flower Water, Niacinamide, Lactic Acid, Hamamelis Virginiana Extract, Glycerin, Phenoxyethanol',
            usage: [
                'Aplica con algodón después de la limpieza',
                'También puedes aplicar con las manos',
                'Usa mañana y noche',
                'Deja secar antes del siguiente paso'
            ],
            tips: [
                'No enjuagues después de aplicar',
                'Perfecto para preparar la piel',
                'Puedes usarlo como spray refrescante'
            ],
            benefits: [
                { icon: '🌸', title: 'Equilibra el pH', desc: 'Restaura el equilibrio natural' },
                { icon: '🔍', title: 'Minimiza Poros', desc: 'Poros visiblemente más pequeños' },
                { icon: '✨', title: 'Prepara la Piel', desc: 'Mejora absorción de productos' }
            ],
            skinTypes: ['Piel Mixta', 'Piel Grasa', 'Piel Normal'],
            reviews: [
                { name: 'Lucía P.', rating: 5, text: 'Mis poros se ven mucho más pequeños desde que lo uso.', date: '2024-01-15', avatar: 'L' },
                { name: 'Fernanda G.', rating: 4, text: 'Buen tónico, aunque el olor a rosas es muy fuerte para mi gusto.', date: '2024-01-11', avatar: 'F' }
            ]
        },
        'mascarilla': {
            ingredients: [
                { name: 'Arcilla Verde', benefit: 'Purifica profundamente' },
                { name: 'Té Verde', benefit: 'Antioxidante y calmante' },
                { name: 'Carbón Activado', benefit: 'Absorbe impurezas' },
                { name: 'Ácido Salicílico', benefit: 'Desobstruye poros' }
            ],
            inci: 'Montmorillonite, Camellia Sinensis Leaf Extract, Charcoal Powder, Salicylic Acid, Kaolin, Glycerin',
            usage: [
                'Aplica sobre piel limpia y seca',
                'Evita el contorno de ojos y labios',
                'Deja actuar 10-15 minutos',
                'Retira con agua tibia y movimientos suaves'
            ],
            tips: [
                'Usa 1-2 veces por semana máximo',
                'Hidrata bien después de usar',
                'No dejes que se seque completamente'
            ],
            benefits: [
                { icon: '🍃', title: 'Purificación Profunda', desc: 'Elimina impurezas y toxinas' },
                { icon: '🎯', title: 'Control de Grasa', desc: 'Regula la producción de sebo' },
                { icon: '✨', title: 'Piel Más Lisa', desc: 'Textura refinada y suave' }
            ],
            skinTypes: ['Piel Grasa', 'Piel Mixta', 'Piel con Acné'],
            reviews: [
                { name: 'Daniela L.', rating: 5, text: 'La mejor mascarilla que he probado. Mi piel queda súper limpia.', date: '2024-01-13', avatar: 'D' },
                { name: 'Paola R.', rating: 4, text: 'Funciona muy bien, pero hay que tener cuidado de no dejarla secar mucho.', date: '2024-01-09', avatar: 'P' }
            ]
        }
    };
    
    return productDatabase[productId] || {
        ingredients: [{ name: 'Información no disponible', benefit: '' }],
        inci: 'Lista de ingredientes no disponible',
        usage: ['Consulta las instrucciones del empaque'],
        tips: ['Realiza una prueba de parche antes del primer uso'],
        benefits: [{ icon: '✨', title: 'Beneficios múltiples', desc: 'Consulta la descripción del producto' }],
        skinTypes: ['Consulta con especialista'],
        reviews: [{ name: 'Usuario', rating: 5, text: 'Producto recomendado', date: '2024-01-01', avatar: 'U' }]
    };
}

function showProductModal(productData) {
    const modal = document.getElementById('productModal');
    
    // Actualizar información básica
    document.getElementById('productModalTitle').textContent = productData.name;
    document.getElementById('productModalName').textContent = productData.name;
    
    // Actualizar imagen del modal
    const modalImageContainer = document.querySelector('.product-modal-image');
    if (productData.image) {
        modalImageContainer.innerHTML = `<img src="${productData.image}" alt="${productData.name}" class="product-modal-photo">`;
    } else {
        modalImageContainer.innerHTML = `<div class="product-modal-placeholder">🧴</div>`;
    }
    
    document.getElementById('productModalBadge').textContent = productData.badge;
    document.getElementById('productModalStars').textContent = productData.rating.split(' ')[0];
    document.getElementById('productModalReviewCount').textContent = `(${productData.reviews.length} reseñas)`;
    document.getElementById('productModalCurrentPrice').textContent = productData.currentPrice;
    document.getElementById('productModalDescription').textContent = productData.description;
    
    // Precio original si existe
    const originalPriceEl = document.getElementById('productModalOriginalPrice');
    if (productData.originalPrice) {
        originalPriceEl.textContent = productData.originalPrice;
        originalPriceEl.style.display = 'inline';
    } else {
        originalPriceEl.style.display = 'none';
    }
    
    // Configurar botón de favoritos
    const modalFavoriteBtn = document.getElementById('modalFavoriteBtn');
    const favorites = getFavorites();
    if (favorites.includes(productData.id)) {
        modalFavoriteBtn.classList.add('favorited');
        modalFavoriteBtn.querySelector('.text').textContent = 'En favoritos';
        modalFavoriteBtn.querySelector('.heart').textContent = '❤️';
    } else {
        modalFavoriteBtn.classList.remove('favorited');
        modalFavoriteBtn.querySelector('.text').textContent = 'Agregar a favoritos';
        modalFavoriteBtn.querySelector('.heart').textContent = '🤍';
    }
    
    modalFavoriteBtn.onclick = () => toggleFavorite(modalFavoriteBtn, productData.id);
    
    // Llenar contenido de tabs
    fillIngredientsTab(productData);
    fillUsageTab(productData);
    fillReviewsTab(productData);
    fillBenefitsTab(productData);
    
    // Mostrar modal
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function hideProductModal() {
    const modal = document.getElementById('productModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function setupProductTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            // Actualizar botones
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Actualizar paneles
            tabPanels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === targetTab) {
                    panel.classList.add('active');
                }
            });
        });
    });
}

function fillIngredientsTab(productData) {
    const ingredientsList = document.getElementById('productIngredients');
    const inciList = document.getElementById('productInciList');
    
    ingredientsList.innerHTML = productData.ingredients.map(ingredient => `
        <div class="ingredient-item">
            <span class="ingredient-name">${ingredient.name}</span>
            <span class="ingredient-benefit">${ingredient.benefit}</span>
        </div>
    `).join('');
    
    inciList.textContent = productData.inci;
}

function fillUsageTab(productData) {
    const usageSteps = document.getElementById('productUsage');
    const tips = document.getElementById('productTips');
    
    usageSteps.innerHTML = productData.usage.map((step, index) => `
        <div class="usage-step">
            <div class="step-number">${index + 1}</div>
            <div class="step-text">${step}</div>
        </div>
    `).join('');
    
    tips.innerHTML = productData.tips.map(tip => `<li>${tip}</li>`).join('');
}

function fillReviewsTab(productData) {
    const reviewsList = document.getElementById('reviewsList');
    const overallRating = document.getElementById('overallRating');
    const overallStars = document.getElementById('overallStars');
    const totalReviews = document.getElementById('totalReviews');
    
    // Calcular rating promedio
    const avgRating = productData.reviews.reduce((sum, review) => sum + review.rating, 0) / productData.reviews.length;
    
    overallRating.textContent = avgRating.toFixed(1);
    overallStars.textContent = '⭐'.repeat(Math.round(avgRating));
    totalReviews.textContent = `${productData.reviews.length} reseñas`;
    
    reviewsList.innerHTML = productData.reviews.map(review => `
        <div class="review-item">
            <div class="review-header">
                <div class="reviewer-info">
                    <div class="reviewer-avatar">${review.avatar}</div>
                    <div>
                        <div class="reviewer-name">${review.name}</div>
                        <div class="review-rating">${'⭐'.repeat(review.rating)}</div>
                    </div>
                </div>
                <div class="review-date">${new Date(review.date).toLocaleDateString('es-ES')}</div>
            </div>
            <div class="review-text">${review.text}</div>
        </div>
    `).join('');
}

function fillBenefitsTab(productData) {
    const benefitsGrid = document.getElementById('productBenefits');
    const skinTypes = document.getElementById('productSkinTypes');
    
    benefitsGrid.innerHTML = productData.benefits.map(benefit => `
        <div class="benefit-item">
            <div class="benefit-icon">${benefit.icon}</div>
            <div class="benefit-text">
                <h5>${benefit.title}</h5>
                <p>${benefit.desc}</p>
            </div>
        </div>
    `).join('');
    
    skinTypes.innerHTML = productData.skinTypes.map(type => 
        `<span class="skin-tag">${type}</span>`
    ).join('');
}

// Modal de Favoritos
function showFavoritesModal() {
    const modal = document.getElementById('favoritesModal');
    const favorites = getFavorites();
    
    // Actualizar estadísticas
    document.getElementById('totalFavorites').textContent = favorites.length;
    
    // Calcular valor total
    let totalValue = 0;
    const favoritesList = document.getElementById('favoritesList');
    
    if (favorites.length === 0) {
        favoritesList.innerHTML = `
            <div class="empty-favorites">
                <div class="empty-icon">💔</div>
                <h4>No tienes productos favoritos aún</h4>
                <p>Explora nuestros productos y agrega tus favoritos haciendo click en el corazón</p>
                <button class="browse-products-btn" id="browseProductsBtn">Explorar Productos</button>
            </div>
        `;
        
        // Configurar botón de explorar
        document.getElementById('browseProductsBtn').addEventListener('click', () => {
            hideFavoritesModal();
            document.getElementById('products').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    } else {
        // Mostrar productos favoritos
        const favoriteItems = favorites.map(productId => {
            const productCard = document.querySelector(`[data-product="${productId}"]`).closest('.product-card');
            const name = productCard.querySelector('h3').textContent;
            const description = productCard.querySelector('.product-description').textContent;
            const price = productCard.querySelector('.current-price').textContent;
            const image = productCard.querySelector('.product-photo')?.src || '';
            
            // Sumar al valor total
            const priceValue = parseFloat(price.replace('$', ''));
            totalValue += priceValue;
            
            return `
                <div class="favorite-item">
                    <div class="favorite-item-image">
                        <img src="${image}" alt="${name}">
                    </div>
                    <div class="favorite-item-info">
                        <h4>${name}</h4>
                        <p>${description.substring(0, 100)}...</p>
                        <div class="favorite-item-price">${price}</div>
                    </div>
                    <div class="favorite-item-actions">
                        <button class="favorite-action-btn view" onclick="viewFavoriteProduct('${productId}')">👁️</button>
                        <button class="favorite-action-btn remove" onclick="removeFavoriteFromModal('${productId}')">🗑️</button>
                    </div>
                </div>
            `;
        }).join('');
        
        favoritesList.innerHTML = favoriteItems;
    }
    
    document.getElementById('totalValue').textContent = `$${totalValue.toFixed(2)}`;
    
    // Mostrar modal
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function hideFavoritesModal() {
    const modal = document.getElementById('favoritesModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function viewFavoriteProduct(productId) {
    const productCard = document.querySelector(`[data-product="${productId}"]`).closest('.product-card');
    const productData = extractProductData(productCard);
    hideFavoritesModal();
    showProductModal(productData);
}

function removeFavoriteFromModal(productId) {
    const button = document.querySelector(`[data-product="${productId}"]`);
    toggleFavorite(button, productId);
    showFavoritesModal(); // Refrescar modal
}

// Modal de Perfil
function showProfileModal() {
    const modal = document.getElementById('profileModal');
    const authData = localStorage.getItem('glowCareAuth') || sessionStorage.getItem('glowCareAuth');
    const userData = localStorage.getItem('glowCareUser');
    
    if (authData) {
        const user = JSON.parse(authData);
        const registeredUser = userData ? JSON.parse(userData) : {};
        
        // Actualizar información del perfil
        document.getElementById('profileName').textContent = user.name || 'Usuario';
        document.getElementById('profileEmail').textContent = user.email || 'usuario@email.com';
        document.getElementById('profileAvatar').textContent = user.avatar || '👤';
        
        // Calcular días como miembro
        const loginDate = new Date(user.loginTime);
        const today = new Date();
        const daysDiff = Math.floor((today - loginDate) / (1000 * 60 * 60 * 24));
        document.getElementById('memberSince').textContent = loginDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
        document.getElementById('daysSinceMember').textContent = daysDiff;
        
        // Llenar formulario
        document.getElementById('profileNameInput').value = user.name || '';
        document.getElementById('profileEmailInput').value = user.email || '';
        document.getElementById('profileAgeInput').value = registeredUser.age || '';
        document.getElementById('profileSkinTypeInput').value = registeredUser.skinType || '';
        
        // Actualizar tipo de piel actual
        updateCurrentSkinType(registeredUser.skinType || 'combination');
        
        // Actualizar estadísticas de actividad
        document.getElementById('activityFavorites').textContent = getFavorites().length;
    }
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function hideProfileModal() {
    const modal = document.getElementById('profileModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function updateCurrentSkinType(skinType) {
    const skinTypeData = {
        dry: { icon: '🌹', name: 'Piel Seca', desc: 'Tu piel necesita hidratación intensa y productos suaves.' },
        oily: { icon: '🌿', name: 'Piel Grasa', desc: 'Tu piel produce exceso de sebo y necesita control de grasa.' },
        combination: { icon: '🌸', name: 'Piel Mixta', desc: 'Tu piel tiene diferentes necesidades en distintas zonas.' },
        sensitive: { icon: '🌼', name: 'Piel Sensible', desc: 'Tu piel reacciona fácilmente a productos y factores externos.' }
    };
    
    const data = skinTypeData[skinType] || skinTypeData.combination;
    document.getElementById('currentSkinIcon').textContent = data.icon;
    document.getElementById('currentSkinType').textContent = data.name;
    document.getElementById('currentSkinDescription').textContent = data.desc;
    
    // Mostrar productos recomendados
    const recommendedProducts = document.getElementById('recommendedProducts');
    const categoryMap = {
        dry: 'hidratacion',
        oily: 'limpieza',
        combination: 'tratamiento',
        sensitive: 'hidratacion'
    };
    
    const category = categoryMap[skinType] || 'hidratacion';
    const products = document.querySelectorAll(`[data-category="${category}"]`);
    
    recommendedProducts.innerHTML = Array.from(products).slice(0, 3).map(product => {
        const name = product.querySelector('h3').textContent;
        const price = product.querySelector('.current-price').textContent;
        const image = product.querySelector('.product-photo')?.src || '';
        
        return `
            <div class="recommended-product">
                <img src="${image}" alt="${name}" style="width: 100%; height: 120px; object-fit: cover; border-radius: 10px; margin-bottom: 0.5rem;">
                <h5 style="margin: 0 0 0.3rem 0; font-size: 0.9rem;">${name}</h5>
                <p style="margin: 0; color: var(--primary-pink); font-weight: 600;">${price}</p>
            </div>
        `;
    }).join('');
}

// Modal de Configuración
function showSettingsModal() {
    const modal = document.getElementById('settingsModal');
    
    // Cargar configuraciones guardadas
    loadSettings();
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function hideSettingsModal() {
    const modal = document.getElementById('settingsModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function loadSettings() {
    const settings = JSON.parse(localStorage.getItem('glowCareSettings') || '{}');
    
    // Cargar configuraciones de notificaciones
    document.getElementById('newsletterToggle').checked = settings.newsletter !== false;
    document.getElementById('offersToggle').checked = settings.offers !== false;
    document.getElementById('remindersToggle').checked = settings.reminders === true;
    
    // Cargar configuraciones de apariencia
    document.getElementById('themeSelect').value = settings.theme || 'pink';
    document.getElementById('animationsToggle').checked = settings.animations !== false;
    
    // Cargar configuraciones de privacidad
    document.getElementById('publicProfileToggle').checked = settings.publicProfile === true;
    document.getElementById('analyticsToggle').checked = settings.analytics !== false;
}

function saveSettings() {
    const settings = {
        newsletter: document.getElementById('newsletterToggle').checked,
        offers: document.getElementById('offersToggle').checked,
        reminders: document.getElementById('remindersToggle').checked,
        theme: document.getElementById('themeSelect').value,
        animations: document.getElementById('animationsToggle').checked,
        publicProfile: document.getElementById('publicProfileToggle').checked,
        analytics: document.getElementById('analyticsToggle').checked
    };
    
    localStorage.setItem('glowCareSettings', JSON.stringify(settings));
    showMessage('Configuración guardada correctamente', 'success');
    
    // Aplicar tema si cambió
    applyTheme(settings.theme);
}

function applyTheme(theme) {
    const root = document.documentElement;
    
    const themes = {
        pink: {
            primary: '#FFB6C1',
            secondary: '#E6E6FA',
            accent: '#FFCCCB',
            purple: '#D8BFD8',
            light: '#FFE4E1'
        },
        purple: {
            primary: '#DDA0DD',
            secondary: '#E6E6FA',
            accent: '#D8BFD8',
            purple: '#9370DB',
            light: '#F0E6FF'
        },
        green: {
            primary: '#98FB98',
            secondary: '#F0FFF0',
            accent: '#90EE90',
            purple: '#8FBC8F',
            light: '#F5FFFA'
        },
        blue: {
            primary: '#87CEEB',
            secondary: '#F0F8FF',
            accent: '#B0E0E6',
            purple: '#6495ED',
            light: '#F0FFFF'
        }
    };
    
    const selectedTheme = themes[theme] || themes.pink;
    
    root.style.setProperty('--primary-pink', selectedTheme.primary);
    root.style.setProperty('--secondary-lavender', selectedTheme.secondary);
    root.style.setProperty('--accent-peach', selectedTheme.accent);
    root.style.setProperty('--soft-purple', selectedTheme.purple);
    root.style.setProperty('--light-pink', selectedTheme.light);
}

// Configurar event listeners para los modales
function setupModalEventListeners() {
    // Favoritos Modal
    const closeFavoritesModal = document.getElementById('closeFavoritesModal');
    const favoritesModal = document.getElementById('favoritesModal');
    
    if (closeFavoritesModal) {
        closeFavoritesModal.addEventListener('click', hideFavoritesModal);
    }
    
    if (favoritesModal) {
        favoritesModal.addEventListener('click', (e) => {
            if (e.target === favoritesModal) hideFavoritesModal();
        });
    }
    
    // Profile Modal
    const closeProfileModal = document.getElementById('closeProfileModal');
    const profileModal = document.getElementById('profileModal');
    
    if (closeProfileModal) {
        closeProfileModal.addEventListener('click', hideProfileModal);
    }
    
    if (profileModal) {
        profileModal.addEventListener('click', (e) => {
            if (e.target === profileModal) hideProfileModal();
        });
    }
    
    // Settings Modal
    const closeSettingsModal = document.getElementById('closeSettingsModal');
    const settingsModal = document.getElementById('settingsModal');
    
    if (closeSettingsModal) {
        closeSettingsModal.addEventListener('click', hideSettingsModal);
    }
    
    if (settingsModal) {
        settingsModal.addEventListener('click', (e) => {
            if (e.target === settingsModal) hideSettingsModal();
        });
    }
    
    // Profile Tabs
    const profileTabBtns = document.querySelectorAll('.profile-tab-btn');
    const profileTabPanels = document.querySelectorAll('.profile-tab-panel');
    
    profileTabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            profileTabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            profileTabPanels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === targetTab) {
                    panel.classList.add('active');
                }
            });
        });
    });
    
    // Profile Form
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const userData = {
                name: formData.get('name'),
                email: formData.get('email'),
                age: formData.get('age'),
                skinType: formData.get('skinType')
            };
            
            // Actualizar datos del usuario
            const authData = localStorage.getItem('glowCareAuth') || sessionStorage.getItem('glowCareAuth');
            if (authData) {
                const user = JSON.parse(authData);
                user.name = userData.name;
                user.email = userData.email;
                
                if (user.rememberMe) {
                    localStorage.setItem('glowCareAuth', JSON.stringify(user));
                } else {
                    sessionStorage.setItem('glowCareAuth', JSON.stringify(user));
                }
                
                localStorage.setItem('glowCareUser', JSON.stringify(userData));
                updateAuthUI(user);
                updateCurrentSkinType(userData.skinType);
                
                showMessage('Perfil actualizado correctamente', 'success');
            }
        });
    }
    
    // Settings Form
    const saveSettingsBtn = document.getElementById('saveSettingsBtn');
    if (saveSettingsBtn) {
        saveSettingsBtn.addEventListener('click', saveSettings);
    }
    
    // Retake Quiz Button
    const retakeQuizBtn = document.getElementById('retakeQuizBtn');
    if (retakeQuizBtn) {
        retakeQuizBtn.addEventListener('click', () => {
            hideProfileModal();
            document.getElementById('quiz').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    }
    
    // Settings Action Buttons
    const exportDataBtn = document.getElementById('exportDataBtn');
    const changePasswordBtn = document.getElementById('changePasswordBtn');
    const deleteAccountBtn = document.getElementById('deleteAccountBtn');
    
    if (exportDataBtn) {
        exportDataBtn.addEventListener('click', () => {
            showMessage('Función de exportar datos no disponible en la demo', 'info');
        });
    }
    
    if (changePasswordBtn) {
        changePasswordBtn.addEventListener('click', () => {
            showMessage('Función de cambiar contraseña no disponible en la demo', 'info');
        });
    }
    
    if (deleteAccountBtn) {
        deleteAccountBtn.addEventListener('click', () => {
            if (confirm('¿Estás segura de que quieres eliminar tu cuenta? Esta acción no se puede deshacer.')) {
                localStorage.removeItem('glowCareAuth');
                sessionStorage.removeItem('glowCareAuth');
                localStorage.removeItem('glowCareUser');
                localStorage.removeItem('glowCareFavorites');
                localStorage.removeItem('glowCareSettings');
                
                updateAuthUI(null);
                hideSettingsModal();
                showMessage('Cuenta eliminada correctamente', 'info');
            }
        });
    }
    
    // Change Avatar Button
    const changeAvatarBtn = document.getElementById('changeAvatarBtn');
    if (changeAvatarBtn) {
        changeAvatarBtn.addEventListener('click', () => {
            const avatars = ['👤', '👩', '🙋‍♀️', '💁‍♀️', '🧕', '👩‍🦰', '👩‍🦱', '👩‍🦳', '👩‍🦲'];
            const currentAvatar = document.getElementById('profileAvatar').textContent;
            const currentIndex = avatars.indexOf(currentAvatar);
            const nextIndex = (currentIndex + 1) % avatars.length;
            const newAvatar = avatars[nextIndex];
            
            document.getElementById('profileAvatar').textContent = newAvatar;
            
            // Actualizar en los datos del usuario
            const authData = localStorage.getItem('glowCareAuth') || sessionStorage.getItem('glowCareAuth');
            if (authData) {
                const user = JSON.parse(authData);
                user.avatar = newAvatar;
                
                if (user.rememberMe) {
                    localStorage.setItem('glowCareAuth', JSON.stringify(user));
                } else {
                    sessionStorage.setItem('glowCareAuth', JSON.stringify(user));
                }
                
                updateAuthUI(user);
            }
        });
    }
}

// Cargar tema guardado al inicializar
function loadSavedTheme() {
    const settings = JSON.parse(localStorage.getItem('glowCareSettings') || '{}');
    if (settings.theme) {
        applyTheme(settings.theme);
    }
}

// Exportar funciones para uso global si es necesario
window.App = {
    debounce,
    throttle,
    showMessage,
    getFavorites,
    toggleFavorite,
    updateAuthUI,
    checkAuthStatus,
    showProductModal,
    showFavoritesModal,
    showProfileModal,
    showSettingsModal
};