<script lang="ts">
	import { useTooltip } from '#lib';

	import Card from '../components/Card.svelte';
	import Segmented from '../components/Segmented.svelte';
	import { svelteSource } from '../utils/snippet';

	type Motion = 'fade' | 'slide' | 'pop';

	const MOTIONS: { value: Motion; label: string }[] = [
		{ value: 'fade', label: 'fade (built-in)' },
		{ value: 'slide', label: 'slide' },
		{ value: 'pop', label: 'pop' }
	];

	// `null` falls back to the built-in `__tooltip-enter` / `__tooltip-leave` classes (a fade).
	const CLASS_NAMES: Record<Motion, { enter: string | null; leave: string | null }> = {
		fade: { enter: null, leave: null },
		slide: { enter: 'anim-slide-in', leave: 'anim-slide-out' },
		pop: { enter: 'anim-pop-in', leave: 'anim-pop-out' }
	};

	const KEYFRAMES: Record<Exclude<Motion, 'fade'>, string> = {
		slide: `	:global(.anim-slide-in) {
		animation: slide-in 0.22s ease-out forwards;
	}
	:global(.anim-slide-out) {
		animation: slide-out 0.18s ease-in forwards;
	}
	/* Slide away from the target: moving towards it would put the tooltip over the pointer */
	@keyframes slide-in {
		from {
			opacity: 0;
			transform: translateY(-8px);
		}
	}
	@keyframes slide-out {
		to {
			opacity: 0;
			transform: translateY(-8px);
		}
	}`,
		pop: `	:global(.anim-pop-in) {
		animation: pop-in 0.22s cubic-bezier(0.2, 1.4, 0.4, 1) forwards;
	}
	:global(.anim-pop-out) {
		animation: pop-out 0.15s ease-in forwards;
	}
	/* The tooltip sits above its target: grow from the edge that faces it */
	:global(.anim-pop-in),
	:global(.anim-pop-out) {
		transform-origin: bottom center;
	}
	@keyframes pop-in {
		from {
			opacity: 0;
			transform: scale(0.6);
		}
	}
	@keyframes pop-out {
		to {
			opacity: 0;
			transform: scale(0.6);
		}
	}`
	};

	let animated = $state(true);
	let motion = $state<Motion>('fade');

	const classNames = $derived(CLASS_NAMES[motion]);

	const code = $derived(
		motion === 'fade'
			? svelteSource({
					markup: `<!-- animated: true uses the built-in fade (__tooltip-enter / __tooltip-leave) -->
<button use:useTooltip={{ content: 'Hello!', animated: ${animated} }}>
	Hover or focus me
</button>`
				})
			: svelteSource({
					markup: `<button
	use:useTooltip={{
		content: 'Hello!',
		animated: ${animated},
		animationEnterClassName: '${classNames.enter}',
		animationLeaveClassName: '${classNames.leave}'
	}}
>
	Hover or focus me
</button>`,
					style: `${KEYFRAMES[motion].replace(/^\t/gm, '')}

/* Keep the animation under reduced motion but make it instant: a leave animation
   that never ends delays the removal of the tooltip until a 1 s timeout. */
@media (prefers-reduced-motion: reduce) {
	:global(.anim-${motion}-in),
	:global(.anim-${motion}-out) {
		animation-duration: 0.001ms;
	}
}`
				})
	);
</script>

<style>
	/* Declare the animation outside the media query and only shorten it under reduced motion,
	   so that `animationend` still fires and the tooltip is removed right away. */
	:global(.anim-slide-in) {
		animation: slide-in 0.22s ease-out forwards;
	}

	:global(.anim-slide-out) {
		animation: slide-out 0.18s ease-in forwards;
	}

	:global(.anim-pop-in) {
		animation: pop-in 0.22s cubic-bezier(0.2, 1.4, 0.4, 1) forwards;
	}

	:global(.anim-pop-out) {
		animation: pop-out 0.15s ease-in forwards;
	}

	/* The tooltip sits above its target: grow from the edge that faces it. */
	:global(.anim-pop-in),
	:global(.anim-pop-out) {
		transform-origin: bottom center;
	}

	/* Slide away from the target: moving towards it would put the tooltip over the pointer. */
	@keyframes slide-in {
		from {
			opacity: 0;
			transform: translateY(-8px);
		}
	}

	@keyframes slide-out {
		to {
			opacity: 0;
			transform: translateY(-8px);
		}
	}

	@keyframes pop-in {
		from {
			opacity: 0;
			transform: scale(0.6);
		}
	}

	@keyframes pop-out {
		to {
			opacity: 0;
			transform: scale(0.6);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		:global(.anim-slide-in),
		:global(.anim-slide-out),
		:global(.anim-pop-in),
		:global(.anim-pop-out) {
			animation-duration: 0.001ms;
		}
	}
</style>

<Card title="Animations" badge="animated" {code}>
	{#snippet description()}
		Set <code>animated</code> to fade the tooltip in and out. Swap the built-in animation for your
		own with <code>animationEnterClassName</code> and <code>animationLeaveClassName</code>: the
		tooltip waits for <code>animationend</code> before leaving the DOM.
	{/snippet}

	<div class="card__stage">
		<div class="stage__preview">
			<button
				type="button"
				class="target"
				use:useTooltip={{
					content: 'Hello!',
					animated,
					animationEnterClassName: classNames.enter,
					animationLeaveClassName: classNames.leave
				}}
			>
				Hover or focus me
			</button>
		</div>
		<div class="stage__controls">
			<label class="switch">
				<input type="checkbox" bind:checked={animated} />
				animated
			</label>
			<div class="control">
				<span class="control__label">animation</span>
				<Segmented label="Animation" options={MOTIONS} bind:value={motion} />
			</div>
		</div>
	</div>
</Card>
