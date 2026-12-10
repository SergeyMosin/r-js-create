
/**
 * @typedef {Object} HomeViewState
 * @property {import('@/js/main.js').AppState['header']} header
 * @property {string[]} features
 * @property {string[]} moreFeatures
 */
/**
* @param {HomeViewState} state
*/
function create(state) {

    console.log('create home.html')

    state.features = [
        'Build step is optional.',
        'HTML is the API.',
        'State is the source of truth.',
        'If you know HTML and JavaScript, you already know r-js.',
        'No dependencies',
    ]
    state.moreFeatures = [
        'Form input bindings',
        'Conditional rendering',
        'List rendering (with auto slicing)',
        'Lightweight components',
        'Read-only and two-way props bindings',
        'Shadow DOM support for components',
        'Error boundaries',
        'Dynamic views',
        'Singleton (reusable) components',
        'Component (and element) lifecycle hooks',
        'SSR friendly hydration',
        'Router-agnostic',
    ]
}
function kill() {
    console.log('unloading home.html')
}