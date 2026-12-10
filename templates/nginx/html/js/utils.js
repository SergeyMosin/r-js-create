let currentRoute = ''
/**
 * @param {Object<string,Function>} routes 
 * @param {string} homeRoute
 */
export function initRouter(routes, homeRoute = '/') {
    function handleRoute() {
        const path = window.location.hash.slice(2) || homeRoute;

        if (currentRoute === path) {
            return
        }

        const callback = routes[path] || routes['404'];

        if (typeof callback === 'function') {
            currentRoute = path;
            callback();
        }
    }

    window.addEventListener('hashchange', handleRoute);
    handleRoute();
}

/**
 * @param {string} route
 * @returns {Promise<string>}
 */
export async function fetchView(route) {
    const response = await fetch(`views/${route}.html`);
    return await response.text();
}

export const PHI = (1 + Math.sqrt(5)) / 2