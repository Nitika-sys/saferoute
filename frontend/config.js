// Auto-detect the backend URL based on environment.
// The app is deployed as a SINGLE Render service: Flask serves both the API
// and this frontend, so the backend is the same origin as the page.
function getBackendUrl() {
    // Optional manual override (set window.__BACKEND_URL__ before loading this file)
    if (window.__BACKEND_URL__) {
        return window.__BACKEND_URL__;
    }

    const loc = window.location;

    // Local development
    if (loc.hostname === 'localhost' || loc.hostname === '127.0.0.1') {
        // If the page is served by the Flask app itself, use the same origin.
        // If it is served by a separate static server on :8000, use the backend port.
        return (loc.port === '8000') ? 'http://localhost:5001' : loc.origin;
    }

    // Production (Render): the frontend is served by the Flask backend,
    // so the API lives on the exact same origin — no hardcoded URL needed.
    return loc.origin;
}

// Export the backend URL
window.BACKEND_URL = getBackendUrl();

console.log('🌐 Backend URL configured:', window.BACKEND_URL);
