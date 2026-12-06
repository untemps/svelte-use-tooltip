<script lang="ts">
	import { useTooltip, type TooltipPosition } from '#lib';

	import Card from '../components/Card.svelte';
	import Pill from '../components/Pill.svelte';
	import Segmented from '../components/Segmented.svelte';
	import { svelteSource } from '../utils/snippet';

	type Pin = 'card' | 'top' | 'bottom' | 'left' | 'right' | 'left-gap';

	// Where the target sits, and the side the tooltip asks for: the one facing the nearest edge.
	const PINS: { value: Pin; label: string; asked: TooltipPosition; where: string }[] = [
		{ value: 'card', label: 'in the card', asked: 'top', where: 'inside the card' },
		{ value: 'top', label: 'top edge', asked: 'top', where: 'the top edge of the viewport' },
		{ value: 'bottom', label: 'bottom edge', asked: 'bottom', where: 'the bottom edge' },
		{ value: 'left', label: 'left edge', asked: 'left', where: 'the left edge' },
		{ value: 'right', label: 'right edge', asked: 'right', where: 'the right edge' },
		{
			value: 'left-gap',
			label: 'near left edge',
			asked: 'left',
			where: '100 px from the left edge'
		}
	];

	type Outcome = { asked: TooltipPosition; placed: TooltipPosition; width: string | null };

	let pin = $state<Pin>('card');
	let outcome = $state<Outcome | null>(null);
	let target = $state<HTMLElement>();

	const current = $derived(PINS.find((entry) => entry.value === pin) ?? PINS[0]);
	const asked = $derived(current.asked);

	// `onPlacementChange` fires while the tooltip is positioned, right before `onEnter`.
	let flippedTo: TooltipPosition | null = null;

	const describe = () => {
		const id = target?.getAttribute('aria-describedby');
		const tooltip = id ? document.getElementById(id) : null;
		outcome = { asked, placed: flippedTo ?? asked, width: tooltip?.style.width || null };
	};

	const code = $derived(
		svelteSource({
			markup: `<button
	use:useTooltip={{
		content: 'There is no room here, so I adapt',
		position: '${asked}',
		onPlacementChange: (from, to) => console.log(from, '→', to)
	}}
>
	Hover or focus me
</button>`
		})
	);
</script>

<style>
	.slot {
		position: relative;
		display: grid;
		place-items: center;
		min-height: 76px;
		border: 1px dashed var(--border-strong);
		border-radius: var(--radius-sm);
		color: var(--text-faint);
		font-size: var(--step--1);
	}

	.slot__note {
		padding-inline: var(--space-3);
		text-align: center;
	}

	.outcome {
		display: flex;
		justify-content: center;
		min-height: 1.75rem;
		text-align: center;
	}

	/* A pinned target leaves the card and sticks to an edge of the viewport. */
	.pinned {
		position: fixed;
		z-index: 30;
		border-color: var(--accent);
		box-shadow: var(--shadow-lg);
	}

	.pinned--top {
		top: 8px;
		left: 50%;
		transform: translateX(-50%);
	}

	.pinned--bottom {
		bottom: 8px;
		left: 50%;
		transform: translateX(-50%);
	}

	.pinned--left {
		top: 50%;
		left: 8px;
		transform: translateY(-50%);
	}

	.pinned--right {
		top: 50%;
		right: 8px;
		transform: translateY(-50%);
	}

	.pinned--left-gap {
		top: 50%;
		left: 100px;
		transform: translateY(-50%);
	}
</style>

<Card title="Smart placement" badge="onPlacementChange" {code}>
	{#snippet description()}
		When the requested side does not fit in the viewport, the tooltip moves to the side with the
		most room and tells you through <code>onPlacementChange(from, to)</code>. On the left and right,
		an <code>'auto'</code> width first shrinks to the available space (80 px minimum).
	{/snippet}

	<div class="card__stage">
		<div class="slot">
			<button
				type="button"
				bind:this={target}
				class={['target', pin !== 'card' && ['pinned', `pinned--${pin}`]]}
				use:useTooltip={{
					content: 'There is no room here, so I adapt',
					position: asked,
					onPlacementChange: (_from, to) => (flippedTo = to),
					onEnter: describe,
					onLeave: () => (flippedTo = null)
				}}
			>
				Hover or focus me
			</button>
			{#if pin !== 'card'}
				<span class="slot__note">Target pinned to {current.where}</span>
			{/if}
		</div>

		<div class="outcome" aria-live="polite">
			{#if !outcome}
				<span class="hint">Hover or focus the target to see where its tooltip lands.</span>
			{:else if outcome.placed !== outcome.asked}
				<Pill tone="warn">asked {outcome.asked} → placed {outcome.placed}</Pill>
			{:else if outcome.width}
				<Pill tone="live">asked {outcome.asked} → kept, width shrunk to {outcome.width}</Pill>
			{:else}
				<Pill tone="ok">asked {outcome.asked} → it fits</Pill>
			{/if}
		</div>

		<div class="stage__controls">
			<div class="control">
				<span class="control__label">pin the target to</span>
				<Segmented label="Pin the target to" options={PINS} bind:value={pin} />
			</div>
		</div>
	</div>
</Card>
