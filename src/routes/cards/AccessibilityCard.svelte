<script lang="ts">
	import { onMount } from 'svelte';

	import { useTooltip, type ContentActions } from '#lib';

	import Card from '../components/Card.svelte';
	import { svelteSource } from '../utils/snippet';

	type Row = [name: string, value: string | null];
	type Snapshot = { target: Row[]; tooltip: Row[] };

	let ariaLabel = $state('Quick actions');
	let plainTarget = $state<HTMLElement>();
	let dialogTarget = $state<HTMLElement>();
	let plain = $state.raw<Snapshot>({ target: [], tooltip: [] });
	let dialog = $state.raw<Snapshot>({ target: [], tooltip: [] });

	const read = (element: Element | null | undefined, names: string[]): Row[] =>
		names.map((name) => [name, element?.getAttribute(name) ?? null]);

	// While it is open, the plain tooltip is the element that its target describes.
	const inspectPlain = () => {
		const id = plainTarget?.getAttribute('aria-describedby');
		plain = {
			target: read(plainTarget, ['aria-describedby', 'tabindex']),
			tooltip: read(id ? document.getElementById(id) : null, ['role', 'aria-label', 'aria-modal'])
		};
	};

	// The dialog is the element that wraps the cloned content.
	const inspectDialog = () => {
		const tooltip = document.querySelector('.dialog__content')?.closest('[role]');
		dialog = {
			target: read(dialogTarget, ['aria-expanded', 'aria-haspopup', 'tabindex']),
			tooltip: read(tooltip, ['role', 'aria-label', 'aria-modal'])
		};
	};

	const contentActions: ContentActions = {
		'.dialog__rename': { eventType: 'click', callback: () => {}, closeOnCallback: true },
		'.dialog__delete': { eventType: 'click', callback: () => {}, closeOnCallback: true }
	};

	onMount(() => {
		inspectPlain();
		inspectDialog();
	});

	const code = $derived(
		svelteSource({
			script: `const rename = () => console.log('rename');
const remove = () => console.log('remove');`,
			markup: `<!-- No contentActions: role="tooltip", and the target gets aria-describedby while it is open -->
<button use:useTooltip={{ content: 'Just a hint' }}>Plain tooltip</button>

<!-- contentActions + focusable content: role="dialog" with a focus trap.
     The target gets tabindex, aria-haspopup and aria-expanded. -->
<template id="dialog-template">
	<div>
		<button class="rename">Rename</button>
		<button class="delete">Delete</button>
	</div>
</template>

<button
	use:useTooltip={{
		contentSelector: '#dialog-template',
		contentActions: {
			'.rename': { eventType: 'click', callback: rename, closeOnCallback: true },
			'.delete': { eventType: 'click', callback: remove, closeOnCallback: true }
		},
		// The accessible name of the dialog (default: 'Tooltip')
		ariaLabel: '${ariaLabel}'
	}}
>
	Interactive tooltip
</button>`
		})
	);
</script>

<style>
	.inspectors {
		display: grid;
		gap: var(--space-3);
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
	}

	.dialog__content {
		display: flex;
		flex-direction: column;
		gap: 0.375rem;
		min-width: 9rem;
		text-align: left;
	}

	.dialog__btn {
		padding: 0.35em 0.8em;
		border: 0;
		border-radius: 4px;
		background: rgba(255, 255, 255, 0.16);
		color: inherit;
		font: inherit;
		cursor: pointer;
	}

	.dialog__btn:hover {
		background: rgba(255, 255, 255, 0.28);
	}

	.dialog__btn:focus-visible {
		outline: 2px solid #fff;
		outline-offset: 1px;
	}
</style>

<template id="dialog-template">
	<div class="dialog__content">
		<strong>Pick an action</strong>
		<button type="button" class="dialog__btn dialog__rename">Rename</button>
		<button type="button" class="dialog__btn dialog__delete">Delete</button>
	</div>
</template>

{#snippet inspector(title: string, snapshot: Snapshot)}
	<dl class="kv" aria-label={`${title} attributes`}>
		<dt class="kv__title">target</dt>
		{#each snapshot.target as [name, value] (name)}
			<dt>{name}</dt>
			<dd class={{ 'is-empty': value === null }}>{value ?? '—'}</dd>
		{/each}
		<dt class="kv__title">tooltip</dt>
		{#each snapshot.tooltip as [name, value] (name)}
			<dt>{name}</dt>
			<dd class={{ 'is-empty': value === null }}>{value ?? '—'}</dd>
		{/each}
	</dl>
{/snippet}

<Card title="Accessibility" badge="ariaLabel" {code}>
	{#snippet description()}
		A plain tooltip is a <code>role="tooltip"</code> that the target references with
		<code>aria-describedby</code>. With <code>contentActions</code> and focusable content it becomes
		a <code>role="dialog"</code> with a focus trap, labelled by <code>ariaLabel</code>.
	{/snippet}

	<div class="card__stage">
		<div class="stage__preview">
			<button
				type="button"
				bind:this={plainTarget}
				class="target"
				use:useTooltip={{
					content: 'Just a hint',
					onEnter: inspectPlain,
					onLeave: inspectPlain
				}}
			>
				Plain tooltip
			</button>
			<button
				type="button"
				bind:this={dialogTarget}
				class="target"
				use:useTooltip={{
					contentSelector: '#dialog-template',
					contentActions,
					ariaLabel,
					onEnter: inspectDialog,
					onLeave: inspectDialog
				}}
			>
				Interactive tooltip
			</button>
		</div>
		<div class="inspectors">
			<div class="control">
				<span class="control__label">plain tooltip</span>
				{@render inspector('Plain tooltip', plain)}
			</div>
			<div class="control">
				<span class="control__label">interactive tooltip</span>
				{@render inspector('Interactive tooltip', dialog)}
			</div>
		</div>
		<div class="stage__controls">
			<label class="control">
				<span class="control__label">ariaLabel</span>
				<input class="field" type="text" bind:value={ariaLabel} />
			</label>
			<p class="hint">
				Focus a target with <kbd>Tab</kbd> to keep its tooltip open while you read the attributes.
			</p>
		</div>
	</div>
</Card>
