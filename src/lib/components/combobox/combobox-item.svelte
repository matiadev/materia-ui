<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type ComboboxItemProps = {
		value: string;
		disabled?: boolean;
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { ComboboxItem as UiComboboxItem } from '@ui-sdk/svelte/combobox';

	let { value, disabled, class: className, children }: ComboboxItemProps = $props();
</script>

<UiComboboxItem {value} {disabled} class={['mako-combobox-item', className]}>
	{@render children()}
</UiComboboxItem>
