<script lang="ts">
	import Pill from './Pill.svelte';

	let { visible, locked = false }: { visible: boolean; locked?: boolean } = $props();
</script>

{#if visible}
	<Pill tone="live">{locked ? 'tooltip: visible (locked)' : 'tooltip: visible'}</Pill>
{:else}
	<Pill dot={false}>tooltip: hidden</Pill>
{/if}
