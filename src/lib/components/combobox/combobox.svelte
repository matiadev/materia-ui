<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type ComboboxProps = {
		value?: string | null;
		defaultValue?: string | null;
		onValueChange?: (value: string | null) => void;
		disabled?: boolean;
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { Combobox as UiCombobox } from '@ui-sdk/svelte/combobox';
	import { playSound } from '../../sound/index.js';

	let {
		value = $bindable(),
		defaultValue,
		onValueChange,
		disabled,
		class: className,
		children
	}: ComboboxProps = $props();
</script>

<div class={['mako-combobox', className]}>
	<UiCombobox
		bind:value
		defaultValue={value === undefined ? defaultValue : undefined}
		{disabled}
		onValueChange={(next) => {
			if (!Array.isArray(next)) {
				if (next != null) playSound('confirm');
				onValueChange?.(next);
			}
		}}
	>
		{@render children()}
	</UiCombobox>
</div>
