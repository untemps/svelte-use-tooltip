<script lang="ts">
	import { useTooltip } from '#lib';

	import Card from '../components/Card.svelte';
	import EventLog from '../components/EventLog.svelte';
	import { appendEntry, describeEvent, type LogEntry } from '../utils/log';
	import { svelteSource } from '../utils/snippet';

	let log = $state.raw<LogEntry[]>([]);

	const record = (name: string, event?: Event) => {
		const { detail, note } = describeEvent(event);
		log = appendEntry(log, name, detail, note);
	};

	const code = svelteSource({
		markup: `<button
	use:useTooltip={{
		content: 'Watch the log',
		// event is the native DOM event behind the change, or undefined when the
		// tooltip was opened or closed through the \`open\` option
		onEnter: (event) => console.log('onEnter', event?.type),
		onLeave: (event) => console.log('onLeave', event?.type)
	}}
>
	Hover, focus or press Esc
</button>`
	});
</script>

<Card title="Lifecycle callbacks" badge="onEnter · onLeave" {code}>
	{#snippet description()}
		<code>onEnter</code> and <code>onLeave</code> receive the native event that caused the change: a
		<code>MouseEvent</code>, a <code>FocusEvent</code>, a <code>KeyboardEvent</code> for
		<kbd>Esc</kbd>, a <code>TouchEvent</code>, or <code>undefined</code> when <code>open</code>
		drove it.
	{/snippet}

	<div class="card__stage">
		<div class="stage__preview">
			<button
				type="button"
				class="target"
				use:useTooltip={{
					content: 'Watch the log',
					onEnter: (event) => record('onEnter', event),
					onLeave: (event) => record('onLeave', event)
				}}
			>
				Hover, focus or press Esc
			</button>
		</div>
		<EventLog
			entries={log}
			label="Callback log"
			empty="No callback yet: hover the target, then leave it or press Esc."
		/>
		<div class="btn-row">
			<button
				type="button"
				class="btn btn--ghost btn--sm"
				onclick={() => (log = [])}
				disabled={log.length === 0}
			>
				Clear log
			</button>
		</div>
	</div>
</Card>
