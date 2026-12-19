<script lang="ts">
	import { useTooltip, type TooltipPosition } from '#lib';

	import Card from '../components/Card.svelte';
	import Segmented from '../components/Segmented.svelte';
	import { svelteSource } from '../utils/snippet';

	type Skin = 'default' | 'brand' | 'ink' | 'pill';

	const SKINS: { value: Skin; label: string }[] = [
		{ value: 'default', label: 'default' },
		{ value: 'brand', label: 'brand' },
		{ value: 'ink', label: 'ink' },
		{ value: 'pill', label: 'pill' }
	];

	const POSITIONS: { value: TooltipPosition; label: string }[] = [
		{ value: 'top', label: 'top' },
		{ value: 'right', label: 'right' },
		{ value: 'bottom', label: 'bottom' },
		{ value: 'left', label: 'left' }
	];

	// Only used to print the CSS of the selected skin in the source view.
	const SKIN_COLORS: Record<Skin, string> = {
		default: '',
		brand: '#d93a00',
		ink: '#1e293b',
		pill: '#0f766e'
	};

	let skin = $state<Skin>('brand');
	let position = $state<TooltipPosition>('top');
	let flippedTo = $state<TooltipPosition | null>(null);

	// The arrow follows the side the tooltip really ended up on, not only the requested one.
	const side = $derived(flippedTo ?? position);
	const containerClassName = $derived(skin === 'default' ? null : `tip tip-${skin} tip-${side}`);

	const code = $derived(
		skin === 'default'
			? svelteSource({
					markup: `<!-- No containerClassName: the tooltip receives "__tooltip __tooltip-${side}" -->
<button use:useTooltip={{ content: 'Styled by the library', position: '${position}' }}>
	Hover or focus me
</button>`
				})
			: svelteSource({
					script: `let side = $state('${position}');`,
					markup: `<button
	use:useTooltip={{
		content: 'Styled with my own classes',
		position: '${position}',
		containerClassName: 'tip tip-${skin} tip-' + side,
		// Keep the arrow in sync when the tooltip flips to another side
		onPlacementChange: (_from, to) => (side = to)
	}}
>
	Hover or focus me
</button>`,
					style: `/* containerClassName replaces the default "__tooltip" classes */
:global(.tip) {
	position: absolute;
	z-index: 9999;
	width: max-content;
	max-width: 16rem;
	padding: 0.5rem 0.75rem;
	border-radius: 10px;
	background: var(--tip-bg);
	color: var(--tip-fg);
	text-align: center;
}
:global(.tip-${skin}) {
	--tip-bg: ${SKIN_COLORS[skin]};
	--tip-fg: #fff;
}
:global(.tip::after) {
	content: '';
	position: absolute;
	border: 6px solid transparent;
}
:global(.tip-top::after) {
	top: 100%;
	left: 50%;
	margin-left: -6px;
	border-top-color: var(--tip-bg);
}
/* …same idea for tip-bottom, tip-left and tip-right */`
				})
	);
</script>

<style>
	/* The tooltip lives in <body>, so its styles have to be global. */
	:global(.tip) {
		position: absolute;
		z-index: 9999;
		width: max-content;
		max-width: 16rem;
		padding: 0.5rem 0.75rem;
		border-radius: 10px;
		background: var(--tip-bg);
		color: var(--tip-fg);
		text-align: center;
		box-shadow: var(--shadow-md);
	}

	:global(.tip::after) {
		content: '';
		position: absolute;
		border: 6px solid transparent;
	}

	:global(.tip-top::after) {
		top: 100%;
		left: 50%;
		margin-left: -6px;
		border-top-color: var(--tip-bg);
	}

	:global(.tip-bottom::after) {
		bottom: 100%;
		left: 50%;
		margin-left: -6px;
		border-bottom-color: var(--tip-bg);
	}

	:global(.tip-left::after) {
		left: 100%;
		top: 50%;
		margin-top: -6px;
		border-left-color: var(--tip-bg);
	}

	:global(.tip-right::after) {
		right: 100%;
		top: 50%;
		margin-top: -6px;
		border-right-color: var(--tip-bg);
	}

	:global(.tip-brand) {
		--tip-bg: var(--brand);
		--tip-fg: var(--accent-contrast);
	}

	:global(.tip-ink) {
		--tip-bg: #1e293b;
		--tip-fg: #f8fafc;
	}

	:global(.tip-pill) {
		--tip-bg: #0f766e;
		--tip-fg: #ecfeff;
		padding-inline: 1rem;
		border-radius: 999px;
	}
</style>

<Card title="Custom styling" badge="containerClassName" {code}>
	{#snippet description()}
		Without <code>containerClassName</code> the tooltip gets the default
		<code>__tooltip __tooltip-&lt;side&gt;</code> classes. Pass your own to replace them, and use
		<code>onPlacementChange</code> to keep a custom arrow on the right side.
	{/snippet}

	<div class="card__stage">
		<div class="stage__preview">
			<button
				type="button"
				class="target"
				use:useTooltip={{
					content: 'Styled with my own classes',
					position,
					containerClassName,
					onPlacementChange: (_from, to) => (flippedTo = to),
					onLeave: () => (flippedTo = null)
				}}
			>
				Hover or focus me
			</button>
		</div>
		<div class="stage__controls">
			<div class="control">
				<span class="control__label">skin</span>
				<Segmented label="Skin" options={SKINS} bind:value={skin} />
			</div>
			<div class="control">
				<span class="control__label">position</span>
				<Segmented label="Position" options={POSITIONS} bind:value={position} />
			</div>
		</div>
	</div>
</Card>
