<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type ComboboxLabelProps = {
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { ComboboxLabel as UiComboboxLabel } from '@ui-sdk/svelte/combobox';

	let { class: className, children }: ComboboxLabelProps = $props();
</script>

<UiComboboxLabel class={['mako-field-label', className]}>
	{@render children()}
</UiComboboxLabel>
