<script lang="ts">
	import { useTooltip } from '#lib';

	import Card from '../components/Card.svelte';
	import Pill from '../components/Pill.svelte';
	import { svelteSource } from '../utils/snippet';

	let portalTarget = $state<HTMLElement>();
	let inlineTarget = $state<HTMLElement>();
	let portalParent = $state<string | null>(null);
	let inlineParent = $state<string | null>(null);

	// While it is open, the tooltip is the element that the target points to with aria-describedby.
	const parentOf = (target?: HTMLElement) => {
		const id = target?.getAttribute('aria-describedby');
		return (id && document.getElementById(id)?.parentElement?.tagName.toLowerCase()) || null;
	};

	const code = svelteSource({
		markup: `<!-- portal: true (default) appends the tooltip to <body> with position: fixed,
     so no ancestor can clip it or trap it in a stacking context -->
<button use:useTooltip={{ content: 'I live in <body>', position: 'bottom' }}>
	portal: true
</button>

<!-- portal: false appends it inside the target, like before v4 -->
<div
	role="button"
	tabindex="0"
	use:useTooltip={{ content: 'I live inside my target', position: 'bottom', portal: false }}
>
	portal: false
</div>`
	});
</script>

<style>
	.clip {
		position: relative;
		display: flex;
		align-items: flex-start;
		justify-content: center;
		gap: var(--space-4);
		height: 84px;
		padding: 8px var(--space-4) 0;
		overflow: hidden;
		border: 2px dashed var(--border-strong);
		border-radius: var(--radius-sm);
	}

	.clip__tag {
		position: absolute;
		right: 8px;
		bottom: 4px;
		color: var(--text-faint);
		font-family: var(--font-mono);
		font-size: 0.7rem;
	}
</style>

<Card title="Portal or inline" badge="portal" {code}>
	{#snippet description()}
		By default the tooltip is appended to <code>&lt;body&gt;</code>, so an ancestor with
		<code>overflow: hidden</code>, <code>transform</code> or <code>filter</code> cannot clip it.
		<code>portal: false</code> renders it inside the target instead.
	{/snippet}

	<div class="card__stage">
		<div class="clip">
			<span class="clip__tag">overflow: hidden</span>
			<button
				type="button"
				bind:this={portalTarget}
				class="target"
				use:useTooltip={{
					content: 'I live in <body>',
					position: 'bottom',
					portal: true,
					onEnter: () => (portalParent = parentOf(portalTarget))
				}}
			>
				portal: true
			</button>
			<div
				role="button"
				tabindex="0"
				bind:this={inlineTarget}
				class="target"
				use:useTooltip={{
					content: 'I live inside my target',
					position: 'bottom',
					portal: false,
					onEnter: () => (inlineParent = parentOf(inlineTarget))
				}}
			>
				portal: false
			</div>
		</div>
		<div class="pill-row" aria-live="polite">
			<Pill tone={portalParent ? 'ok' : ''} dot={false}>
				portal: true → in &lt;{portalParent ?? '…'}&gt;
			</Pill>
			<Pill tone={inlineParent ? 'warn' : ''} dot={false}>
				portal: false → in &lt;{inlineParent ?? '…'}&gt;
			</Pill>
		</div>
		<p class="hint">
			Hover both targets: the inline tooltip is cut by the dashed box, the portaled one is not.
		</p>
	</div>
</Card>
