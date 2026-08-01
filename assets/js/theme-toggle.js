/**
 * Theme Toggle Script
 * Antigravity Online Grocery Store eCommerce Template
 * Implements persistent dark/light theme switching with zero FOUC (Flash of Unstyled Content).
 */

(function () {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        document.documentElement.classList.remove('dark');
    }
})();

document.addEventListener('DOMContentLoaded', () => {
    const themeToggles = document.querySelectorAll('.theme-toggle');
    
    // Set initial toggle button states if they contain icons or active states
    const updateToggleUI = (theme) => {
        themeToggles.forEach(toggle => {
            if (theme === 'dark') {
                toggle.classList.add('active');
                toggle.setAttribute('aria-label', 'Switch to Light Mode');
                const icon = toggle.querySelector('i');
                if (icon) {
                    icon.className = 'bi bi-sun-fill text-warning';
                }
            } else {
                toggle.classList.remove('active');
                toggle.setAttribute('aria-label', 'Switch to Dark Mode');
                const icon = toggle.querySelector('i');
                if (icon) {
                    icon.className = 'bi bi-moon-stars-fill text-muted';
                }
            }
        });
    };

    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    updateToggleUI(currentTheme);

    themeToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const currentTheme = document.documentElement.getAttribute('data-theme');
            let newTheme = 'light';
            
            if (currentTheme === 'light') {
                newTheme = 'dark';
            }
            
            document.documentElement.setAttribute('data-theme', newTheme);
            if (newTheme === 'dark') {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }
            
            localStorage.setItem('theme', newTheme);
            updateToggleUI(newTheme);
            
            // Dispatch a theme changed event for external animators (like GSAP recoloring)
            window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: newTheme } }));
        });
    });
});
