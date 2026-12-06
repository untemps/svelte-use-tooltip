<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		tone = '',
		dot = true,
		children
	}: {
		tone?: '' | 'ok' | 'warn' | 'danger' | 'live';
		dot?: boolean;
		children: Snippet;
	} = $props();
</script>

<span class={['pill', tone && `pill--${tone}`]}>
	{#if dot}<span class="pill__dot"></span>{/if}
	{@render children()}
</span>
