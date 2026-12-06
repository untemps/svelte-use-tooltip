<script lang="ts">
	import { useTooltip } from '#lib';

	import Card from '../components/Card.svelte';
	import StatusPill from '../components/StatusPill.svelte';
	import { svelteSource } from '../utils/snippet';

	let visible = $state(false);

	const code = svelteSource({
		markup: `<button use:useTooltip={{ content: 'Hello! I am a tooltip.' }}>
	Hover or focus me
</button>`
	});
</script>

<Card title="Drop-in action" badge="content" {code}>
	{#snippet description()}
		Add <code>use:useTooltip</code> to any element and pass a string as <code>content</code>. The
		tooltip opens on hover and keyboard focus, and closes on leave, blur or <kbd>Esc</kbd>.
	{/snippet}

	<div class="card__stage card__stage--center">
		<button
			type="button"
			class="target"
			use:useTooltip={{
				content: 'Hello! I am a tooltip.',
				onEnter: () => (visible = true),
				onLeave: () => (visible = false)
			}}
		>
			Hover or focus me
		</button>
		<StatusPill {visible} />
	</div>
</Card>
