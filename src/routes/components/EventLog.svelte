<script lang="ts">
	import type { LogEntry } from '../utils/log';

	let {
		entries,
		label = 'Event log',
		empty = 'No events yet.'
	}: {
		entries: LogEntry[];
		label?: string;
		empty?: string;
	} = $props();
</script>

<ol class="log" aria-label={label}>
	{#each entries as entry (entry.id)}
		<li class="log__line">
			<span class="log__time">{entry.time}</span>
			<span class="log__event">{entry.event}</span>
			<span class="log__detail">
				{entry.detail}
				{#if entry.note}<span class="log__note">{entry.note}</span>{/if}
			</span>
		</li>
	{:else}
		<li class="log__empty">{empty}</li>
	{/each}
</ol>
