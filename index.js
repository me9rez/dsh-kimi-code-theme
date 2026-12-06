/**
 * dsh-kimi-code-theme — host half.
 *
 * A no-op loader entry: the feature lives in the browser half (`./client`),
 * which dsh-client-modules loads through this package's `dsh.client`
 * declaration. The client stacks one theme token override layer over the
 * active palette, so every DSH surface, label, border, status color, diff
 * band, scrollbar, and corner radius follows the Kimi Code look in both the
 * Light and Dark appearance settings.
 */

/** Host loader entry for the browser implementation exported from `./client`. */
export function apply() {}
