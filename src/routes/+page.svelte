<script lang="ts">
	import AccessibilityCard from './cards/AccessibilityCard.svelte';
	import ActionsCard from './cards/ActionsCard.svelte';
	import AnimationCard from './cards/AnimationCard.svelte';
	import CallbacksCard from './cards/CallbacksCard.svelte';
	import ControlCard from './cards/ControlCard.svelte';
	import DelaysCard from './cards/DelaysCard.svelte';
	import DropInCard from './cards/DropInCard.svelte';
	import LiveUpdatesCard from './cards/LiveUpdatesCard.svelte';
	import PlacementCard from './cards/PlacementCard.svelte';
	import PortalCard from './cards/PortalCard.svelte';
	import PositionCard from './cards/PositionCard.svelte';
	import RichContentCard from './cards/RichContentCard.svelte';
	import ScrollCard from './cards/ScrollCard.svelte';
	import StylingCard from './cards/StylingCard.svelte';
	import TouchCard from './cards/TouchCard.svelte';
	import TriggersCard from './cards/TriggersCard.svelte';
	import WholeTooltipCard from './cards/WholeTooltipCard.svelte';
	import Banner from './components/Banner.svelte';
	import Footer from './components/Footer.svelte';
	import Header from './components/Header.svelte';

	// One card per capability, from the simplest to the most involved.
	const cards = [
		DropInCard,
		RichContentCard,
		PositionCard,
		PlacementCard,
		ScrollCard,
		StylingCard,
		AnimationCard,
		DelaysCard,
		TriggersCard,
		TouchCard,
		ControlCard,
		LiveUpdatesCard,
		CallbacksCard,
		PortalCard,
		ActionsCard,
		WholeTooltipCard,
		AccessibilityCard
	];
</script>

<svelte:head>
	<title>svelte-use-tooltip · playground</title>
	<meta
		name="description"
		content="svelte-use-tooltip: a Svelte action that adds plain, rich or interactive tooltips to any element."
	/>
</svelte:head>

<div class="page">
	<Header />

	<main class="container" id="main">
		<section class="intro">
			<span class="intro__eyebrow">
				<span class="brand__dot"></span>
				Svelte 5 action · accessible by default
			</span>
			<h1>
				Tooltips for Svelte,
				<br />
				in <span class="accent">one&nbsp;action</span>.
			</h1>
			<p>
				Plain text or rich content, smart placement, delays and animations, programmatic control and
				accessible interactive dialogs — all from a single <code>use:useTooltip</code>.
			</p>
			<div class="intro__meta">
				<span>Hover, focus or tap a target — every card runs the real action.</span>
				<a
					href="https://github.com/untemps/svelte-use-tooltip#readme"
					target="_blank"
					rel="noopener noreferrer"
				>
					Read the docs →
				</a>
			</div>
		</section>

		<Banner />

		<h2 class="section-title">Explore the API</h2>
		<p class="section-lead">
			{cards.length} focused examples, one capability each — from a one-line text tooltip to an accessible
			dialog.
		</p>

		<div class="grid">
			{#each cards as Card (Card)}
				<Card />
			{/each}
		</div>
	</main>

	<Footer />
</div>
