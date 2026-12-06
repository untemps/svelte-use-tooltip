import { tick } from 'svelte';

/**
 * `open: false` closes the tooltip once: pass it, let the action apply it, then go back to
 * `undefined`. A lingering `false` would be re-applied on every update and would close any tooltip
 * that hover or focus opened in the meantime.
 */
export const closeOnce = async (setOpen: (value: boolean | undefined) => void) => {
	setOpen(false);
	await tick();
	setOpen(undefined);
};
