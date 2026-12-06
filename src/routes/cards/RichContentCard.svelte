<script lang="ts">
	import { useTooltip } from '#lib';

	import Card from '../components/Card.svelte';
	import { svelteSource } from '../utils/snippet';

	const code = svelteSource({
		markup: `<!-- A <template> is the best source: its content stays inert until it is cloned -->
<template id="rich-template">
	<span><strong>Rich</strong> content with <em>inline</em> <u>markup</u>.</span>
</template>

<button use:useTooltip={{ contentSelector: '#rich-template' }}>
	From a template
</button>

<!-- A plain element works too: it stays in the page and a clone is shown -->
<span id="rich-source"><strong>Cloned</strong>, <em>not moved</em>.</span>

<button use:useTooltip={{ contentSelector: '#rich-source' }}>
	From a plain element
</button>`
	});
</script>

<template id="rich-template">
	<span><strong>Rich</strong> content with <em>inline</em> <u>markup</u>.</span>
</template>

<Card title="Rich content" badge="contentSelector" {code}>
	{#snippet description()}
		Point <code>contentSelector</code> at a <code>&lt;template&gt;</code> or a plain element to show
		formatted content. The first element child is cloned into the tooltip, and the selector wins
		over <code>content</code>.
	{/snippet}

	<div class="card__stage card__stage--center">
		<div class="stage__preview">
			<button type="button" class="target" use:useTooltip={{ contentSelector: '#rich-template' }}>
				From a template
			</button>
			<button type="button" class="target" use:useTooltip={{ contentSelector: '#rich-source' }}>
				From a plain element
			</button>
		</div>
		<p class="hint">
			Source element, still in the page:
			<span id="rich-source"><strong>Cloned</strong>, <em>not moved</em>.</span>
		</p>
	</div>
</Card>
