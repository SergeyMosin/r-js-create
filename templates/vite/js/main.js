import R from "@rjs-dev/core/alt";
import Navigo from 'navigo';
import { fetchView } from "./utils";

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
 * @typedef {import('@rjs-dev/core/alt').RContext & CustomRProps} CustomRContext
 */

document.addEventListener('DOMContentLoaded', () => {

    const router = new Navigo('/');

    R(/** @type {Element} */(document.getElementById('app')), appState, (state, $r) => {

        const routes = ['home', 'license'];

        // '/' === '/home'
        router.on('/', () => {
            router.navigate('/' + routes[0], { historyAPIMethod: 'replaceState' });
        })

        $r.simpleCache = new Map()

        routes.forEach(route => {

            const viewState = route === 'home'
                ? {
                    header: state.header
                }
                : undefined

            router.on('/' + route, () => {

                fetchView(route)
                    .then(html => {
                        $r.updateView($r.mainView, html, viewState);
                    }).catch(err => {
                        $r.updateView($r.mainView, 'Error loading view, check console for details.', viewState);
                        console.error(err);
                    })
            })
        })

        // We don't need to mutate routes, so we set them on $r instead of state.
        $r.routes = routes;
    })

    // We resolve here because, at this point, the tags with the data-navigo attribute should be rendered.
    router.resolve();

})