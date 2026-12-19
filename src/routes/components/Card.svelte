<script lang="ts">
	import type { Snippet } from 'svelte';

	import CodeBlock from './CodeBlock.svelte';

	let {
		title,
		badge,
		description,
		code,
		children
	}: {
		title: string;
		badge?: string;
		description?: Snippet;
		code?: string;
		children?: Snippet;
	} = $props();
</script>

<article class="card">
	<div class="card__head">
		<h3 class="card__title">
			{title}
			{#if badge}<span class="card__badge">{badge}</span>{/if}
		</h3>
		{#if description}<p class="card__desc">{@render description()}</p>{/if}
	</div>
	<div class="card__body">
		{@render children?.()}
		{#if code}<CodeBlock {code} />{/if}
	</div>
</article>
