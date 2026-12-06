<script lang="ts">
	import { onMount } from 'svelte';

	import CopyButton from './CopyButton.svelte';
	import Icon from './Icon.svelte';

	type Theme = 'light' | 'dark';

	const INSTALL_COMMAND = 'npm i @untemps/svelte-use-tooltip';
	const STORAGE_KEY = 'svelte-use-tooltip-theme';

	// `override` is the visitor's explicit choice; without one the system preference applies.
	let override = $state<Theme | null>(null);
	let systemTheme = $state<Theme>('light');

	const theme = $derived<Theme>(override ?? systemTheme);

	onMount(() => {
		try {
			const saved = localStorage.getItem(STORAGE_KEY);
			if (saved === 'light' || saved === 'dark') override = saved;
		} catch {
			// Storage can be unavailable (private mode, blocked cookies): the system theme applies.
		}

		const media = window.matchMedia('(prefers-color-scheme: dark)');
		const sync = () => (systemTheme = media.matches ? 'dark' : 'light');
		sync();
		media.addEventListener('change', sync);
		return () => media.removeEventListener('change', sync);
	});

	const toggleTheme = () => {
		const next: Theme = theme === 'dark' ? 'light' : 'dark';
		override = next;
		document.documentElement.dataset.theme = next;
		try {
			localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// The choice still applies to the current page.
		}
	};
</script>

<header class="header">
	<div class="container header__inner">
		<span class="brand">
			<span class="brand__icon"><Icon name="tooltip" /></span>
			svelte-use-tooltip
		</span>

		<span class="header__spacer"></span>

		<CopyButton
			value={INSTALL_COMMAND}
			class="install"
			label="Copy install command"
			copiedLabel="Copied install command"
		>
			{#snippet children(copied)}
				<code>{INSTALL_COMMAND}</code>
				<Icon name={copied ? 'check' : 'copy'} size={17} />
			{/snippet}
		</CopyButton>

		<div class="header__actions">
			<a
				class="iconbtn"
				href="https://github.com/untemps/svelte-use-tooltip"
				target="_blank"
				rel="noopener noreferrer"
				aria-label="GitHub repository"
			>
				<Icon name="github" />
			</a>
			<a
				class="iconbtn"
				href="https://www.npmjs.com/package/@untemps/svelte-use-tooltip"
				target="_blank"
				rel="noopener noreferrer"
				aria-label="npm package"
			>
				<Icon name="package" />
			</a>
			<button
				type="button"
				class="iconbtn"
				onclick={toggleTheme}
				aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
			>
				<Icon name={theme === 'dark' ? 'sun' : 'moon'} />
			</button>
		</div>
	</div>
</header>
