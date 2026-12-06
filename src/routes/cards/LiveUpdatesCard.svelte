<script lang="ts">
	import { useTooltip } from '#lib';

	import Card from '../components/Card.svelte';
	import { closeOnce } from '../utils/open';
	import { svelteSource } from '../utils/snippet';

	let content = $state('Edit me while I am open');
	let offset = $state(10);
	let open = $state<boolean | undefined>(undefined);

	const keepOpen = $derived(open === true);

	const setKeepOpen = (on: boolean) => (on ? (open = true) : closeOnce((value) => (open = value)));

	const quote = (text: string) => `'${text.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`;

	const code = $derived(
		svelteSource({
			script: `let content = $state(${quote(content)});
let offset = $state(${offset});`,
			markup: `<input bind:value={content} />
<input type="range" min="5" max="60" bind:value={offset} />

<!-- Each change reaches the action through update(). A new content or offset rebuilds
     the tooltip, so it is locked open here to be seen changing in place -->
<button use:useTooltip={{ content, offset${keepOpen ? ', open: true' : ''} }}>
	Target
</button>`
		})
	);
</script>

<Card title="Live updates" badge="update()" {code}>
	{#snippet description()}
		Options are reactive: change one and Svelte calls <code>update()</code> with the new values. A
		new <code>content</code>, <code>offset</code>, <code>position</code> or
		<code>contentSelector</code> rebuilds the tooltip, so lock it open with <code>open</code> to watch
		it change in place.
	{/snippet}

	<div class="card__stage">
		<div class="stage__preview">
			<button
				type="button"
				class="target"
				use:useTooltip={{ content: content || '…', offset, open }}
			>
				Target
			</button>
		</div>
		<div class="stage__controls">
			<label class="control">
				<span class="control__label">content</span>
				<input class="field" type="text" maxlength="80" bind:value={content} />
			</label>
			<label class="control">
				<span class="control__label">offset <output>{offset}px</output></span>
				<input type="range" min="5" max="60" step="1" bind:value={offset} />
			</label>
			<label class="switch">
				<input
					type="checkbox"
					checked={keepOpen}
					onchange={(event) => setKeepOpen(event.currentTarget.checked)}
				/>
				keep the tooltip open
			</label>
			{#if !keepOpen}
				<p class="hint">Switch it on, then type or drag the slider: the tooltip follows.</p>
			{/if}
		</div>
	</div>
</Card>
