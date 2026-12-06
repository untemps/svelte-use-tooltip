<script lang="ts" generics="T extends string">
	type Option = { value: T; label: string };

	let {
		options,
		value = $bindable(),
		label
	}: {
		options: Option[];
		value: T;
		label: string;
	} = $props();

	const name = $props.id();
</script>

<fieldset class="segmented">
	<legend class="visually-hidden">{label}</legend>
	{#each options as option (option.value)}
		<label class="segmented__item">
			<input
				type="radio"
				{name}
				value={option.value}
				checked={value === option.value}
				onchange={() => (value = option.value)}
			/>
			<span>{option.label}</span>
		</label>
	{/each}
</fieldset>
