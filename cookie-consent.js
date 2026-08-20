document.addEventListener('DOMContentLoaded', () => {
    const CONSENT_KEY = 'aw_cookie_consent';
    const GA_MEASUREMENT_ID = 'G-GN8S0TRQJ9';
    
    const banner = document.getElementById('cookie-consent-banner');
    const acceptBtn = document.getElementById('cookie-accept');
    const declineBtn = document.getElementById('cookie-decline');
    
    // Check if consent has already been given or declined
    const hasConsented = localStorage.getItem(CONSENT_KEY);
    
    if (!hasConsented) {
        // Show banner
        if (banner) {
            banner.style.display = 'flex';
        }
    } else if (hasConsented === 'accepted') {
        // Load GA if already accepted
        loadGoogleAnalytics();
    }
    
    // Event Listeners
    if (acceptBtn) {
        acceptBtn.addEventListener('click', () => {
            localStorage.setItem(CONSENT_KEY, 'accepted');
            if (banner) banner.style.display = 'none';
            loadGoogleAnalytics();
        });
    }
    
    if (declineBtn) {
        declineBtn.addEventListener('click', () => {
            localStorage.setItem(CONSENT_KEY, 'declined');
            if (banner) banner.style.display = 'none';
        });
    }
    
    // Function to dynamically load Google Analytics
    function loadGoogleAnalytics() {
        // Avoid loading twice
        if (document.querySelector(`script[src*="googletagmanager"]`)) return;
        
        // 1. Create the async script tag
        const script = document.createElement('script');
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
        document.head.appendChild(script);
        
        // 2. Initialize dataLayer and gtag function
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', GA_MEASUREMENT_ID);
        
        // Expose gtag globally just in case
        window.gtag = gtag;
    }
});
