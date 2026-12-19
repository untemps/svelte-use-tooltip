<script lang="ts">
	import { useTooltip, type TooltipPosition } from '#lib';

	import Card from '../components/Card.svelte';
	import Segmented from '../components/Segmented.svelte';
	import { svelteSource } from '../utils/snippet';

	const POSITIONS: { value: TooltipPosition; label: string }[] = [
		{ value: 'top', label: 'top' },
		{ value: 'right', label: 'right' },
		{ value: 'bottom', label: 'bottom' },
		{ value: 'left', label: 'left' }
	];

	const WIDTHS = [
		{ value: 'auto', label: 'auto' },
		{ value: '120px', label: '120px' },
		{ value: '220px', label: '220px' }
	];

	let position = $state<TooltipPosition>('top');
	let offset = $state(10);
	let width = $state('auto');

	const code = $derived(
		svelteSource({
			markup: `<button
	use:useTooltip={{
		content: 'A tooltip that wraps on a narrow width',
		position: '${position}',
		offset: ${offset},
		width: '${width}'
	}}
>
	Hover or focus me
</button>`
		})
	);
</script>

<Card title="Position, offset & width" badge="position · offset · width" {code}>
	{#snippet description()}
		Open the tooltip on any side of the target, tune the gap with <code>offset</code> (5 px minimum)
		and cap its <code>width</code>: <code>'auto'</code> fits the content, a CSS size wraps it.
	{/snippet}

	<div class="card__stage">
		<div class="stage__preview">
			<button
				type="button"
				class="target"
				use:useTooltip={{
					content: 'A tooltip that wraps on a narrow width',
					position,
					offset,
					width
				}}
			>
				Hover or focus me
			</button>
		</div>
		<div class="stage__controls">
			<div class="control">
				<span class="control__label">position</span>
				<Segmented label="Position" options={POSITIONS} bind:value={position} />
			</div>
			<label class="control">
				<span class="control__label">offset <output>{offset}px</output></span>
				<input type="range" min="5" max="60" step="1" bind:value={offset} />
			</label>
			<div class="control">
				<span class="control__label">width</span>
				<Segmented label="Width" options={WIDTHS} bind:value={width} />
			</div>
		</div>
	</div>
</Card>
