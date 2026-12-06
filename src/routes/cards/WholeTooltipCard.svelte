<script lang="ts">
	import { useTooltip } from '#lib';

	import Card from '../components/Card.svelte';
	import Pill from '../components/Pill.svelte';
	import { svelteSource } from '../utils/snippet';

	let clicks = $state(0);
	let closeOnCallback = $state(false);

	const code = $derived(
		svelteSource({
			script: `let clicks = $state(0);`,
			markup: `<div
	role="button"
	tabindex="0"
	use:useTooltip={{
		content: 'Click me!',
		// Rendered inside the target so that the pointer can travel from one to the other
		portal: false,
		contentActions: {
			'*': {
				eventType: 'click',
				callback: () => clicks++,
				closeOnCallback: ${closeOnCallback}
			}
		}
	}}
>
	Hover me, then click the tooltip
</div>`
		})
	);
</script>

<Card title="Clickable tooltip" badge="contentActions '*'" {code}>
	{#snippet description()}
		The special <code>'*'</code> key targets the whole tooltip, no <code>contentSelector</code>
		needed. A tooltip with no focusable content closes as soon as the pointer leaves the target when it
		is portaled, so render it inside the target with <code>portal: false</code> to let the pointer reach
		it.
	{/snippet}

	<div class="card__stage card__stage--center">
		<div
			role="button"
			tabindex="0"
			class="target"
			use:useTooltip={{
				content: 'Click me!',
				portal: false,
				contentActions: {
					'*': {
						eventType: 'click',
						callback: () => clicks++,
						closeOnCallback
					}
				}
			}}
		>
			Hover me, then click the tooltip
		</div>
		<Pill tone={clicks > 0 ? 'live' : ''} dot={false}>
			tooltip clicked {clicks}
			{clicks === 1 ? 'time' : 'times'}
		</Pill>
		<label class="switch">
			<input type="checkbox" bind:checked={closeOnCallback} />
			closeOnCallback
		</label>
	</div>
</Card>
