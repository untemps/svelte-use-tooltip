<script lang="ts">
	import { useTooltip } from '#lib';

	import Card from '../components/Card.svelte';
	import StatusPill from '../components/StatusPill.svelte';
	import { svelteSource } from '../utils/snippet';

	type Preset = { label: string; showOn: string[]; hideOn: string[] };

	const EVENTS = ['mouseenter', 'mouseleave', 'focusin', 'focusout', 'click', 'dblclick'];

	const PRESETS: Preset[] = [
		{
			label: 'hover & focus (default)',
			showOn: ['mouseenter', 'focusin'],
			hideOn: ['mouseleave', 'focusout']
		},
		{ label: 'click to toggle', showOn: ['click'], hideOn: ['click'] },
		{ label: 'double-click', showOn: ['dblclick'], hideOn: ['mouseleave'] },
		{ label: 'sticky', showOn: ['click'], hideOn: [] }
	];

	let showOn = $state.raw<string[]>([...PRESETS[0].showOn]);
	let hideOn = $state.raw<string[]>([...PRESETS[0].hideOn]);
	let visible = $state(false);

	const toggle = (list: string[], event: string) =>
		list.includes(event) ? list.filter((entry) => entry !== event) : [...list, event];

	const apply = (preset: Preset) => {
		showOn = [...preset.showOn];
		hideOn = [...preset.hideOn];
	};

	const format = (list: string[]) => `[${list.map((event) => `'${event}'`).join(', ')}]`;

	const code = $derived(
		svelteSource({
			markup: `<button
	use:useTooltip={{
		content: 'Pick your triggers',
		showOn: ${format(showOn)},
		hideOn: ${format(hideOn)}
	}}
>
	Hover, focus or click me
</button>`
		})
	);
</script>

<Card title="Custom triggers" badge="showOn · hideOn" {code}>
	{#snippet description()}
		Choose the DOM events that show and hide the tooltip. An event listed in both
		<code>showOn</code> and <code>hideOn</code> toggles it. With an empty <code>hideOn</code> the
		tooltip stays open until <kbd>Esc</kbd>.
	{/snippet}

	<div class="card__stage">
		<div class="stage__preview">
			<button
				type="button"
				class="target"
				use:useTooltip={{
					content: 'Pick your triggers',
					showOn,
					hideOn,
					onEnter: () => (visible = true),
					onLeave: () => (visible = false)
				}}
			>
				Hover, focus or click me
			</button>
			<StatusPill {visible} />
		</div>
		<div class="stage__controls">
			<div class="control">
				<span class="control__label">presets</span>
				<div class="btn-row">
					{#each PRESETS as preset (preset.label)}
						<button type="button" class="btn btn--ghost btn--sm" onclick={() => apply(preset)}>
							{preset.label}
						</button>
					{/each}
				</div>
			</div>
			<div class="control">
				<span class="control__label">showOn</span>
				<div class="chips" role="group" aria-label="Events that show the tooltip">
					{#each EVENTS as event (event)}
						<button
							type="button"
							class="chip"
							aria-pressed={showOn.includes(event)}
							onclick={() => (showOn = toggle(showOn, event))}
						>
							{event}
						</button>
					{/each}
				</div>
			</div>
			<div class="control">
				<span class="control__label">hideOn</span>
				<div class="chips" role="group" aria-label="Events that hide the tooltip">
					{#each EVENTS as event (event)}
						<button
							type="button"
							class="chip"
							aria-pressed={hideOn.includes(event)}
							onclick={() => (hideOn = toggle(hideOn, event))}
						>
							{event}
						</button>
					{/each}
				</div>
			</div>
			{#if showOn.length === 0}
				<p class="hint">With an empty <code>showOn</code>, nothing can open the tooltip.</p>
			{/if}
		</div>
	</div>
</Card>
