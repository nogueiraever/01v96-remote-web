/* global URL, URLSearchParams */
/**
 * Configuração compartilhada do frontend.
 *
 * Em navegadores comuns, a origem do backend continua sendo a origem da página.
 * Em runtimes como Capacitor (capacitor:// ou ionic://), configure explicitamente com:
 *   - query string: ?backendUrl=http://IP:PORT
 *   - localStorage: MIXER_BACKEND_URL=http://IP:PORT
 *   - antes deste script: window.MIXER_BACKEND_CONFIG = { backendUrl: 'http://IP:PORT' }
 */
(function () {
    const STORAGE_KEYS = ['MIXER_BACKEND_URL', 'mixerBackendUrl', 'backendUrl'];
    const QUERY_KEYS = ['backendUrl', 'backend', 'apiUrl'];

    function trimTrailingSlash(value) {
        return String(value || '').trim().replace(/\/+$/, '');
    }

    function isHttpUrl(value) {
        return /^https?:\/\//i.test(value);
    }

    function readStorage() {
        for (const key of STORAGE_KEYS) {
            const value = localStorage.getItem(key);
            if (value) return value;
        }
        return '';
    }

    function readQuery() {
        const params = new URLSearchParams(window.location.search || '');
        for (const key of QUERY_KEYS) {
            const value = params.get(key);
            if (value) return value;
        }
        return '';
    }

    function resolveBackendUrl() {
        const configured = window.MIXER_BACKEND_CONFIG || {};
        const queryValue = readQuery();
        const explicitUrl = queryValue || configured.backendUrl || configured.BACKEND_URL || readStorage();

        if (queryValue) {
            localStorage.setItem(STORAGE_KEYS[0], queryValue);
        }

        const url = trimTrailingSlash(explicitUrl || window.location.origin);
        if (url && isHttpUrl(url)) return url;

        return trimTrailingSlash(window.location.origin);
    }

    function buildBackendUrl(path) {
        if (!path) return window.MIXER_BACKEND_URL;
        if (isHttpUrl(path)) return path;
        return new URL(path, `${window.MIXER_BACKEND_URL}/`).toString();
    }

    window.MIXER_BACKEND_URL = resolveBackendUrl();
    window.mixerBackendUrl = window.MIXER_BACKEND_URL;
    window.mixerApiUrl = buildBackendUrl;
})();
