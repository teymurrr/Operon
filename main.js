document.addEventListener('DOMContentLoaded', () => {
    // 1. Solutions Tabs Logic
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    const solutionBg = document.querySelector('.solutions__left-bg');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            const bgImage = button.getAttribute('data-image');

            // Toggle active buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Toggle active panes
            tabPanes.forEach(pane => pane.classList.remove('active'));
            const targetPane = document.getElementById(`tab-${tabId}`);
            if (targetPane) targetPane.classList.add('active');

            // Change background image
            if (solutionBg && bgImage) {
                solutionBg.style.backgroundImage = `url('${bgImage}')`;
            }
        });
    });

    // 2. Logo Scroll Interaction
    const headerLogo = document.querySelector('.header__logo');
    if (headerLogo) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                headerLogo.classList.add('is-scrolled');
            } else {
                headerLogo.classList.remove('is-scrolled');
            }
        });
    }

    // 3. Burger Menu Logic
    const burgerBtn = document.querySelector('.header__burger');
    const header = document.querySelector('.header');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-menu__btn');

    if (burgerBtn && header) {
        burgerBtn.addEventListener('click', () => {
            header.classList.toggle('is-menu-open');
            document.body.classList.toggle('lock-scroll');
        });

        // Close menu on link click
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                header.classList.remove('is-menu-open');
                document.body.classList.remove('lock-scroll');
            });
        });
    }

    // 4. Internationalization (i18n) Logic
    const langCurrentText = document.querySelector('.lang-current span');
    const langOptions = document.querySelectorAll('.lang-option');
    const mobileLangBtns = document.querySelectorAll('.mobile-lang-btn');
    const translatableElements = document.querySelectorAll('[data-i18n]');

    // Helper to get nested translation value
    const getTranslationValue = (key, lang) => {
        return key.split('.').reduce((obj, k) => obj && obj[k], translations[lang]);
    };

    const setLanguage = (lang) => {
        if (!translations[lang]) return;

        // 1. Update all translated text
        translatableElements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = getTranslationValue(key, lang);
            if (translation) {
                if (translation.includes('<')) {
                    el.innerHTML = translation;
                } else {
                    el.textContent = translation;
                }
            }
        });

        // 2. Update HTML lang attribute
        document.documentElement.lang = lang;

        // 3. Update Dropdown UI (Desktop)
        if (langCurrentText) langCurrentText.textContent = lang.toUpperCase();
        langOptions.forEach(opt => {
            opt.classList.toggle('active', opt.textContent.toLowerCase() === lang);
        });

        // 4. Update Mobile Lang Buttons
        mobileLangBtns.forEach(btn => {
            btn.classList.toggle('active', btn.textContent.toLowerCase() === lang);
        });

        // 5. Save preference
        localStorage.setItem('preferred-lang', lang);
    };

    // Event Listeners for Desktop Dropdown
    langOptions.forEach(opt => {
        opt.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = opt.textContent.toLowerCase();
            setLanguage(lang);
        });
    });

    // Event Listeners for Mobile Menu Buttons
    mobileLangBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = btn.textContent.toLowerCase();
            setLanguage(lang);
        });
    });

    // Initialize Language
    const savedLangPreference = localStorage.getItem('preferred-lang');
    const browserLanguage = navigator.language.split('-')[0];
    const initialLanguage = savedLangPreference || (translations[browserLanguage] ? browserLanguage : 'en');
    setLanguage(initialLanguage);
});
