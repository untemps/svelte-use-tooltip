<script lang="ts">
	import { useTooltip } from '#lib';

	import Card from '../components/Card.svelte';
	import { closeOnce } from '../utils/open';
	import { svelteSource } from '../utils/snippet';

	let open = $state<boolean | undefined>(undefined);

	const keepOpen = $derived(open === true);

	const setKeepOpen = (on: boolean) => (on ? (open = true) : closeOnce((value) => (open = value)));

	const code = svelteSource({
		markup: `<!-- The tooltip is repositioned when the window resizes or scrolls,
     and when any scrollable ancestor of the target scrolls -->
<div style="height: 150px; overflow: auto">
	<div style="height: 420px">
		<button use:useTooltip={{ content: 'I follow my target', position: 'right', open: true }}>
			Scroll the box
		</button>
	</div>
</div>`
	});
</script>

<style>
	.scroller {
		height: 150px;
		overflow: auto;
		border: 1px dashed var(--border-strong);
		border-radius: var(--radius-sm);
		background: var(--surface);
	}

	.scroller__content {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-6);
		height: 420px;
		padding: var(--space-4);
	}
</style>

<Card title="Follows its target" badge="scroll · resize" {code}>
	{#snippet description()}
		The tooltip is positioned again when the window resizes or scrolls, and when any scrollable
		ancestor of the target scrolls. Lock it open and scroll the box: it stays glued to its target.
	{/snippet}

	<div class="card__stage">
		<!-- A scrollable region must be reachable with the keyboard, so it takes the focus. -->
		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<div class="scroller" role="region" aria-label="Scrollable box" tabindex="0">
			<div class="scroller__content">
				<button
					type="button"
					class="target"
					use:useTooltip={{ content: 'I follow my target', position: 'right', open }}
				>
					Scroll the box
				</button>
				<span class="hint">keep scrolling ↓</span>
			</div>
		</div>
		<div class="stage__controls">
			<label class="switch">
				<input
					type="checkbox"
					checked={keepOpen}
					onchange={(event) => setKeepOpen(event.currentTarget.checked)}
				/>
				keep the tooltip open
			</label>
			<p class="hint">Resize the window or scroll the page while it is open: same thing.</p>
		</div>
	</div>
</Card>
