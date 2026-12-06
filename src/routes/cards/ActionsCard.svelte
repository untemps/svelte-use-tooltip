<script lang="ts">
	import { useTooltip, type ContentActions } from '#lib';

	import Card from '../components/Card.svelte';
	import EventLog from '../components/EventLog.svelte';
	import { appendEntry, type LogEntry } from '../utils/log';
	import { svelteSource } from '../utils/snippet';

	let log = $state.raw<LogEntry[]>([]);

	// A callback receives its callbackParams first, then the native event.
	const record = (...args: unknown[]) => {
		const event = args[args.length - 1] as Event;
		const params = args.slice(0, -1).map((param) => JSON.stringify(param));
		log = appendEntry(
			log,
			event.type,
			`callback(${[...params, event.constructor.name].join(', ')})`
		);
	};

	const contentActions: ContentActions = {
		'.menu__like': {
			eventType: 'click',
			callback: record,
			callbackParams: ['like'],
			closeOnCallback: false
		},
		// An array attaches several listeners to the same element
		'.menu__share': [
			{ eventType: 'click', callback: record, callbackParams: ['share'], closeOnCallback: true },
			{ eventType: 'mouseenter', callback: record, callbackParams: ['share hovered'] }
		],
		'.menu__close': {
			eventType: 'click',
			callback: record,
			callbackParams: ['close'],
			closeOnCallback: true
		}
	};

	const code = svelteSource({
		script: `// callback(...callbackParams, event)
const record = (name: string, event: Event) => console.log(name, event.type);`,
		markup: `<template id="actions-template">
	<div>
		<button class="like">Like</button>
		<button class="share">Share</button>
		<button class="close">Close</button>
	</div>
</template>

<button
	use:useTooltip={{
		contentSelector: '#actions-template',
		contentActions: {
			'.like': {
				eventType: 'click',
				callback: record,
				callbackParams: ['like'],
				closeOnCallback: false
			},
			// An array attaches several listeners to the same element
			'.share': [
				{ eventType: 'click', callback: record, callbackParams: ['share'], closeOnCallback: true },
				{ eventType: 'mouseenter', callback: record, callbackParams: ['share hovered'] }
			],
			'.close': {
				eventType: 'click',
				callback: record,
				callbackParams: ['close'],
				closeOnCallback: true
			}
		}
	}}
>
	Hover or focus me
</button>`
	});
</script>

<style>
	.menu {
		display: flex;
		flex-direction: column;
		gap: 0.375rem;
		min-width: 9rem;
		text-align: left;
	}

	.menu__btn {
		padding: 0.35em 0.8em;
		border: 0;
		border-radius: 4px;
		background: rgba(255, 255, 255, 0.16);
		color: inherit;
		font: inherit;
		cursor: pointer;
	}

	.menu__btn:hover {
		background: rgba(255, 255, 255, 0.28);
	}

	.menu__btn:focus-visible {
		outline: 2px solid #fff;
		outline-offset: 1px;
	}
</style>

<template id="actions-template">
	<div class="menu">
		<strong>Pick an action</strong>
		<button type="button" class="menu__btn menu__like">Like</button>
		<button type="button" class="menu__btn menu__share">Share</button>
		<button type="button" class="menu__btn menu__close">Close</button>
	</div>
</template>

<Card title="Interactive content" badge="contentActions" {code}>
	{#snippet description()}
		Wire the content with <code>contentActions</code>: each CSS selector maps to one action or an
		array of them. The callback gets <code>callbackParams</code> then the event, and
		<code>closeOnCallback</code> closes the tooltip. With focusable content it becomes an accessible dialog.
	{/snippet}

	<div class="card__stage">
		<div class="stage__preview">
			<button
				type="button"
				class="target"
				use:useTooltip={{
					contentSelector: '#actions-template',
					contentActions,
					position: 'right'
				}}
			>
				Hover or focus me
			</button>
		</div>
		<EventLog
			entries={log}
			label="Content action log"
			empty="Open the tooltip, then click or hover its buttons."
		/>
		<p class="hint">
			Move the pointer into the tooltip, or use <kbd>Tab</kbd>: focus stays trapped inside, and
			<kbd>Esc</kbd> closes it and gives the focus back to the target.
		</p>
	</div>
</Card>
