<script lang="ts">
	import CopyButton from './CopyButton.svelte';
	import Icon from './Icon.svelte';

	let { code, summary = 'View source' }: { code: string; summary?: string } = $props();
</script>

<details class="code">
	<summary>{summary}</summary>
	<div class="code__body">
		<CopyButton value={code} class="btn btn--ghost btn--sm code__copy">
			{#snippet children(copied)}
				<Icon name={copied ? 'check' : 'copy'} size={16} />
				<span aria-hidden="true">{copied ? 'Copied' : 'Copy'}</span>
			{/snippet}
		</CopyButton>
		<pre><code>{code}</code></pre>
	</div>
</details>
