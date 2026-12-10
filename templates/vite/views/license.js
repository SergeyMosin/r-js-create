import * as utils from '@/js/utils.js'
/**
 * @param {Object} state
 * @param {import('@/js/main.js').CustomRContext} $r
 */
export function create(state, $r) { // << LifeCycle hooks must be EXPORTed
    if ($r.simpleCache.has('license')) {
        console.log('cache hit for "license" key')
        state.license = /** @type {string} */($r.simpleCache.get('license'))
    } else {

        state.loading = true
        fetch('https://raw.githubusercontent.com/SergeyMosin/r-js/master/COPYRIGHT.txt')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok, status: ' + response.status)
                }
                return response.text()
            })
            .then(text => {
                state.license = text
                if ($r.simpleCache) {
                    $r.simpleCache.set('license', text)
                }
            })
            .catch((err) => {
                state.license = 'fetch error. check console.'
                console.error(err)
            })
            .finally(() => {
                state.loading = false
            })
    }
}

export function kill() {
    console.log('unloading license.html, imported φ:', utils.PHI)
}