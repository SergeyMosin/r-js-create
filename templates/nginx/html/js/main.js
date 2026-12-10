import R from './r.alt.min.mjs'
import * as utils from './utils.js'

const appState = {
    header: {
        title: "A Very Simple App",
        subTitle: 'powered by r-js'
    },
}
/** @typedef {typeof appState} AppState */

/**
 * @typedef {Object} CustomRProps
 * @property {string[]} routes
 * @property {Element} mainView
 * @property {Map<string, string>} simpleCache demo for viewSate
 */
/**
 * @typedef {import('@/../r.d.ts').RContext & CustomRProps} CustomRContext
 */

document.addEventListener('DOMContentLoaded', () => {
    /**
     * just to keep IDE types happy
     * @type {import('@/../r.d.ts').default}
     **/
    const _R = R
    _R(/** @type {HTMLElement} */(document.getElementById('app')),
        appState,
        (state, $r) => {
            const routeNames = ['home', 'license']

            $r.simpleCache = new Map()

            /** @type {Object<string,Function>} */
            const routes = {}
            routeNames.forEach(route => {

                const viewState = route === 'home'
                    ? {
                        header: state.header
                    }
                    : undefined

                routes[route] = () => {
                    utils.fetchView(route)
                        .then(html => {
                            $r.updateView($r.mainView, html, viewState);
                        }).catch(err => {
                            $r.updateView($r.mainView, 'Error loading view, check console for details.', viewState);
                            console.error(err);
                        })
                }
            })

            utils.initRouter(routes, 'home')

            // We don't need to mutate routes, so we set them on $r instead of state.
            $r.routes = routeNames
        })
})