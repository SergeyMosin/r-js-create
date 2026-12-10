import { PHI } from '@/js/utils.js'
/**
 * @param {{
 *  align: string,
 *  label: string,
 *  model: string,
 * }} state
 */
export function create(state) {
    if (state.align === undefined) {
        state.align = 'center'
    }
    // just for demo purposes
    console.log('created input-text, imported φ:', PHI)
}
