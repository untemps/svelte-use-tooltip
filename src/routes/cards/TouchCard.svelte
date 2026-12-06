<script lang="ts">
	import { useTooltip } from '#lib';

	import Card from '../components/Card.svelte';
	import Pill from '../components/Pill.svelte';
	import Segmented from '../components/Segmented.svelte';
	import StatusPill from '../components/StatusPill.svelte';
	import { svelteSource } from '../utils/snippet';

	type Behavior = 'hover' | 'toggle';

	const BEHAVIORS: { value: Behavior; label: string }[] = [
		{ value: 'hover', label: 'hover' },
		{ value: 'toggle', label: 'toggle' }
	];

	let behavior = $state<Behavior>('toggle');
	let visible = $state(false);
	let lastChange = $state<string | null>(null);
	let target = $state<HTMLElement>();

	// Desktop browsers do not emit touch events: dispatch them by hand to try the behaviors.
	const simulate = (type: string, outside = false) => {
		(outside ? document.body : target)?.dispatchEvent(new Event(type, { bubbles: true }));
	};

	const NOTES: Record<Behavior, string> = {
		hover: 'hover: touchstart shows the tooltip, touchend and touchcancel hide it',
		toggle: 'toggle: touchend toggles the tooltip, a touchstart elsewhere dismisses it'
	};

	const code = $derived(
		svelteSource({
			markup: `<!-- ${NOTES[behavior]} -->
<button use:useTooltip={{ content: 'Touched!', touchBehavior: '${behavior}' }}>
	Touch me
</button>`
		})
	);
</script>

<Card title="Touch screens" badge="touchBehavior" {code}>
	{#snippet description()}
		Without <code>touchBehavior</code> the action registers no touch listener. <code>'hover'</code>
		mirrors the mouse: <code>touchstart</code> shows, <code>touchend</code> hides.
		<code>'toggle'</code> flips the tooltip on <code>touchend</code> and dismisses it when you touch elsewhere.
	{/snippet}

	<div class="card__stage">
		<div class="stage__preview">
			<button
				type="button"
				bind:this={target}
				class="target"
				use:useTooltip={{
					content: 'Touched!',
					touchBehavior: behavior,
					onEnter: (event) => {
						visible = true;
						lastChange = `shown by ${event?.type ?? 'code'}`;
					},
					onLeave: (event) => {
						visible = false;
						lastChange = `hidden by ${event?.type ?? 'code'}`;
					}
				}}
			>
				Touch me
			</button>
			<StatusPill {visible} />
		</div>
		<div class="pill-row" aria-live="polite">
			<Pill tone={lastChange ? 'live' : ''} dot={false}>{lastChange ?? 'no touch event yet'}</Pill>
		</div>
		<div class="stage__controls">
			<div class="control">
				<span class="control__label">touchBehavior</span>
				<Segmented label="Touch behavior" options={BEHAVIORS} bind:value={behavior} />
			</div>
			<div class="control">
				<span class="control__label">simulate on a desktop</span>
				<div class="btn-row">
					<button
						type="button"
						class="btn btn--ghost btn--sm"
						onclick={() => simulate('touchstart')}
					>
						touchstart
					</button>
					<button type="button" class="btn btn--ghost btn--sm" onclick={() => simulate('touchend')}>
						touchend
					</button>
					<button
						type="button"
						class="btn btn--ghost btn--sm"
						onclick={() => simulate('touchcancel')}
					>
						touchcancel
					</button>
					<button
						type="button"
						class="btn btn--ghost btn--sm"
						onclick={() => simulate('touchstart', true)}
					>
						touchstart elsewhere
					</button>
				</div>
			</div>
		</div>
	</div>
</Card>
