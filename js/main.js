// Dental Tools Hub - Common JS Functionality

document.addEventListener('DOMContentLoaded', () => {
    // 1. Language Setup (Must run first for correct directionality)
    initLanguage();

    // 2. Dark Mode Toggle Setup
    initTheme();

    // 3. Mobile Menu Toggle Setup
    initMobileMenu();

    // 4. Register PWA Service Worker
    registerServiceWorker();

    // 5. Newsletter Subscription Setup
    initNewsletter();
});

// Toast System
function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    // Choose icon based on type
    let iconSvg = '';
    if (type === 'success') {
        iconSvg = `<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>`;
    } else if (type === 'error') {
        iconSvg = `<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>`;
    } else if (type === 'warning') {
        iconSvg = `<svg viewBox="0 0 24 24"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>`;
    } else {
        iconSvg = `<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>`;
    }

    toast.innerHTML = `
        ${iconSvg}
        <div>${message}</div>
    `;

    container.appendChild(toast);

    // Play micro animation
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    // Auto remove toast
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 4000);
}

// Language Translation System
function initLanguage() {
    const langSelect = document.getElementById('lang-switcher');
    
    // Determine initial language
    let currentLang = localStorage.getItem('lang') || 'en';
    
    setLanguage(currentLang);

    if (langSelect) {
        langSelect.value = currentLang;
        langSelect.addEventListener('change', (e) => {
            const lang = e.target.value;
            setLanguage(lang);
            
            // Localized change toast
            if (lang === 'ar') {
                showToast('تم تغيير اللغة إلى العربية', 'info');
            } else {
                showToast('Language switched to English', 'info');
            }
        });
    }
}

function setLanguage(lang) {
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem('lang', lang);

    if (lang === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
    }

    // Sync other lang switcher selectors if any
    const switchers = document.querySelectorAll('#lang-switcher');
    switchers.forEach(sw => {
        sw.value = lang;
    });

    // Dispatch global event for calculators/sub-pages to capture
    const event = new CustomEvent('DentalHubLangChanged', { detail: { lang: lang } });
    document.dispatchEvent(event);
}

// 2. Dark Mode Logic
function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (!themeToggleBtn) return;

    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        let newTheme = 'light';
        
        if (currentTheme === 'light') {
            newTheme = 'dark';
        }
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        // Localized toast
        const isAr = document.documentElement.getAttribute('lang') === 'ar';
        if (isAr) {
            showToast(`تم تفعيل الوضع ${newTheme === 'dark' ? 'الداكن' : 'المضيء'}!`, 'info');
        } else {
            showToast(`Theme switched to ${newTheme} mode!`, 'info');
        }
    });
}

// 3. Mobile Nav Logic
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking links
    const links = document.querySelectorAll('.nav-link:not(.dropdown-toggle), .dropdown-item');
    links.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// 4. Service Worker registration
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js')
                .then(reg => {
                    console.log('ServiceWorker registration successful with scope: ', reg.scope);
                })
                .catch(err => {
                    console.log('ServiceWorker registration failed: ', err);
                });
        });
    }
}

// 5. Newsletter mock submit
function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = form.querySelector('input[type="email"]');
        if (!emailInput || !emailInput.value) return;

        const email = emailInput.value.trim();
        const isAr = document.documentElement.getAttribute('lang') === 'ar';
        
        // Simple regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            const errorMsg = isAr ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.';
            showToast(errorMsg, 'error');
            return;
        }

        // Mock success
        const successMsg = isAr ? 'شكراً لاشتراكك في النشرة البريدية لمركز أدوات طب الأسنان!' : 'Thank you for subscribing to Dental Tools Hub Newsletter!';
        showToast(successMsg, 'success');
        emailInput.value = '';
    });
}

// Export functions to global window object
window.DentalHub = {
    showToast: showToast
};
