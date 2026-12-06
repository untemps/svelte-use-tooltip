<script lang="ts">
	import { onDestroy, type Snippet } from 'svelte';

	import { copyText } from '../utils/clipboard';

	let {
		value,
		label = 'Copy code',
		copiedLabel = 'Copied',
		class: className = '',
		children
	}: {
		value: string;
		label?: string;
		copiedLabel?: string;
		class?: string;
		children: Snippet<[boolean]>;
	} = $props();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	const copy = async () => {
		if (!(await copyText(value))) return;
		copied = true;
		clearTimeout(timer);
		timer = setTimeout(() => (copied = false), 1600);
	};

	onDestroy(() => clearTimeout(timer));
</script>

<button type="button" class={className} onclick={copy} aria-label={copied ? copiedLabel : label}>
	{@render children(copied)}
	<span class="visually-hidden" role="status" aria-live="polite">
		{copied ? 'Copied to clipboard' : ''}
	</span>
</button>
