<script lang="ts">
	import { Field, FieldDescription, FieldError, FieldLabel, Input, Window } from '#lib';

	let name = $state('Cloud');
	let gil = $state('99999');

	const tooHigh = $derived(Number(gil) > 47957);
</script>

<Window style="width: 100%; max-width: 420px; display: grid; gap: 18px">
	<Field>
		<FieldLabel for="field-name">Character Name</FieldLabel>
		<Input id="field-name" bind:value={name} />
		<FieldDescription>Displayed in battle and menu screens.</FieldDescription>
	</Field>

	<Field>
		<FieldLabel for="field-gil">Shop Bid (Gil)</FieldLabel>
		<Input id="field-gil" bind:value={gil} />
		{#if tooHigh}
			<FieldError>Insufficient Gil (Available: 47957 G).</FieldError>
		{:else}
			<FieldDescription>Within available party Gil.</FieldDescription>
		{/if}
	</Field>
</Window>
