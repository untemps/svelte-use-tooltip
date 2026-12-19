<script lang="ts">
	import Icon from './Icon.svelte';
</script>

<div class="banner" role="note">
	<span class="banner__icon"><Icon name="info" size={18} /></span>
	<span>
		Every card below runs the <strong>real action</strong>. Hover or focus a target (<kbd>Tab</kbd>)
		to open its tooltip, press <kbd>Esc</kbd> to dismiss it, and use the controls to change the
		options live: each change reaches the action through <code>update()</code>.
	</span>
</div>
