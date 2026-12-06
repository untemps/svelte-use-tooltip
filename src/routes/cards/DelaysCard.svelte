<script lang="ts">
	import { useTooltip } from '#lib';

	import Card from '../components/Card.svelte';
	import Pill from '../components/Pill.svelte';
	import { svelteSource } from '../utils/snippet';

	let enterDelay = $state(600);
	let leaveDelay = $state(400);
	let shownAfter = $state<number | null>(null);
	let hiddenAfter = $state<number | null>(null);

	// An event's timeStamp is relative to the page's time origin, just like performance.now().
	const elapsed = (event?: Event) =>
		event ? Math.round(performance.now() - event.timeStamp) : null;

	const code = $derived(
		svelteSource({
			markup: `<button
	use:useTooltip={{
		content: 'I took my time',
		enterDelay: ${enterDelay},
		leaveDelay: ${leaveDelay}
	}}
>
	Hover or focus me
</button>`
		})
	);
</script>

<Card title="Delays" badge="enterDelay · leaveDelay" {code}>
	{#snippet description()}
		Wait before showing and before hiding with <code>enterDelay</code> and
		<code>leaveDelay</code> (in milliseconds). Leave the target before the enter delay is over and the
		tooltip never opens.
	{/snippet}

	<div class="card__stage">
		<div class="stage__preview">
			<button
				type="button"
				class="target"
				use:useTooltip={{
					content: 'I took my time',
					enterDelay,
					leaveDelay,
					onEnter: (event) => (shownAfter = elapsed(event)),
					onLeave: (event) => (hiddenAfter = elapsed(event))
				}}
			>
				Hover or focus me
			</button>
		</div>
		<div class="pill-row" aria-live="polite">
			<Pill tone={shownAfter === null ? '' : 'live'} dot={false}>
				shown after {shownAfter ?? '–'} ms
			</Pill>
			<Pill tone={hiddenAfter === null ? '' : 'live'} dot={false}>
				hidden after {hiddenAfter ?? '–'} ms
			</Pill>
		</div>
		<div class="stage__controls">
			<label class="control">
				<span class="control__label">enterDelay <output>{enterDelay} ms</output></span>
				<input type="range" min="0" max="2000" step="50" bind:value={enterDelay} />
			</label>
			<label class="control">
				<span class="control__label">leaveDelay <output>{leaveDelay} ms</output></span>
				<input type="range" min="0" max="2000" step="50" bind:value={leaveDelay} />
			</label>
		</div>
	</div>
</Card>
