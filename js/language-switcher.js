class LanguageSwitcher {
    constructor() {
        this.currentLang = 'en';
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadLanguagePreference();
    }

    bindEvents() {
        document.getElementById('lang-en').addEventListener('click', () => this.switchLanguage('en'));
        document.getElementById('lang-fr').addEventListener('click', () => this.switchLanguage('fr'));
    }

    switchLanguage(lang) {
        this.currentLang = lang;
        this.updateLanguageButtons();
        this.translatePage();
        this.saveLanguagePreference();
    }

    updateLanguageButtons() {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.getElementById(`lang-${this.currentLang}`).classList.add('active');
    }

    translatePage() {
        // Translate all elements with data attributes
        document.querySelectorAll('[data-en], [data-fr]').forEach(element => {
            if (element.getAttribute(`data-${this.currentLang}`)) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = element.getAttribute(`data-${this.currentLang}`);
                } else {
                    element.textContent = element.getAttribute(`data-${this.currentLang}`);
                }
            }
        });

        // Update page title
        const pageTitle = document.querySelector('title');
        const titleKey = `title-${this.currentLang}`;
        if (pageTitle.getAttribute(`data-${titleKey}`)) {
            pageTitle.textContent = pageTitle.getAttribute(`data-${titleKey}`);
        }
    }

    saveLanguagePreference() {
        localStorage.setItem('preferred-language', this.currentLang);
    }

    loadLanguagePreference() {
        const savedLang = localStorage.getItem('preferred-language');
        if (savedLang) {
            this.switchLanguage(savedLang);
        }
    }
}

// Initialize language switcher when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new LanguageSwitcher();
});