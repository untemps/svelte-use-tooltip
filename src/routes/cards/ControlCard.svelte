<script lang="ts">
	import { useTooltip } from '#lib';

	import Card from '../components/Card.svelte';
	import StatusPill from '../components/StatusPill.svelte';
	import { closeOnce } from '../utils/open';
	import { svelteSource } from '../utils/snippet';

	let open = $state<boolean | undefined>(undefined);
	let disabled = $state(false);
	let visible = $state(false);

	const locked = $derived(open === true);

	const close = () => closeOnce((value) => (open = value));

	const code = svelteSource({
		script: `let open = $state<boolean | undefined>(undefined);
let disabled = $state(false);`,
		markup: `<button use:useTooltip={{ content: 'Driven from code', open, disabled }}>
	Target
</button>

<!-- true shows the tooltip and locks it open: hover, focus and Esc are ignored -->
<button onclick={() => (open = true)}>Show and lock</button>

<!-- false closes it once and releases the lock (set it back to undefined afterwards) -->
<button onclick={() => (open = false)}>Hide</button>`
	});
</script>

<Card title="Programmatic control" badge="open · disabled" {code}>
	{#snippet description()}
		<code>open: true</code> shows the tooltip and locks it open, deaf to hover, focus and
		<kbd>Esc</kbd>. <code>open: false</code> closes it once and releases the lock.
		<code>disabled</code> switches the whole thing off, <code>open</code> included.
	{/snippet}

	<div class="card__stage">
		<div class="stage__preview">
			<button
				type="button"
				class="target"
				use:useTooltip={{
					content: 'Driven from code',
					open,
					disabled,
					onEnter: () => (visible = true),
					onLeave: () => (visible = false)
				}}
			>
				Target
			</button>
			<StatusPill {visible} {locked} />
		</div>
		<div class="stage__controls">
			<div class="btn-row">
				<button type="button" class="btn btn--sm" onclick={() => (open = true)}>
					open: true
				</button>
				<button type="button" class="btn btn--sm" onclick={close}>open: false</button>
				<label class="switch">
					<input
						type="checkbox"
						checked={disabled}
						onchange={(event) => {
							disabled = event.currentTarget.checked;
							if (disabled) visible = false;
						}}
					/>
					disabled
				</label>
			</div>
			{#if disabled}
				<p class="hint">Disabled: hover, focus and <code>open</code> have no effect.</p>
			{:else if locked}
				<p class="hint">Locked open: hover out, blur and <kbd>Esc</kbd> are ignored.</p>
			{/if}
		</div>
	</div>
</Card>
