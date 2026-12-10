/**
 * @param {string} route
 * @returns {Promise<string>}
 */
export async function fetchView(route) {
    const response = await fetch(`views/${route}.html`);
    return await response.text();
}

export const PHI = (1 + Math.sqrt(5)) / 2