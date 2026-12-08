<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type SelectItemProps = {
		value: string;
		disabled?: boolean;
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { SelectItem as UiSelectItem } from '@ui-sdk/svelte/select';

	let { value, disabled, class: className, children }: SelectItemProps = $props();
</script>

<UiSelectItem {value} {disabled} class={['mako-select-item', className]}>
	{@render children()}
</UiSelectItem>
