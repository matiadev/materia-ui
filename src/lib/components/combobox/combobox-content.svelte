<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type ComboboxContentProps = {
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import {
		ComboboxContent as UiComboboxContent,
		ComboboxList as UiComboboxList
	} from '@ui-sdk/svelte/combobox';

	let { class: className, children }: ComboboxContentProps = $props();
</script>

<UiComboboxContent sideOffset={6} class={['mako-window', 'mako-combobox-content', className]}>
	<UiComboboxList class="mako-combobox-list">
		{@render children()}
	</UiComboboxList>
</UiComboboxContent>
