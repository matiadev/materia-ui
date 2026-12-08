<script module lang="ts">
	import type { ClassValue } from 'svelte/elements';

	export type ComboboxInputProps = {
		placeholder?: string;
		class?: ClassValue;
	};
</script>

<script lang="ts">
	import { ComboboxInput as UiComboboxInput } from '@ui-sdk/svelte/combobox';

	let { placeholder, class: className }: ComboboxInputProps = $props();
</script>

<UiComboboxInput {placeholder} class={['mako-input', className]} />
