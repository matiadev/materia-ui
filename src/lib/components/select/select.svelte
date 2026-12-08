<script module lang="ts">
	import type { Snippet } from 'svelte';

	export type SelectProps = {
		value?: string | null;
		defaultValue?: string | null;
		onValueChange?: (value: string | null) => void;
		disabled?: boolean;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { Select as UiSelect } from '@ui-sdk/svelte/select';
	import { playSound } from '../../sound/index.js';

	let {
		value = $bindable(),
		defaultValue,
		onValueChange,
		disabled,
		children
	}: SelectProps = $props();
</script>

<UiSelect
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
</UiSelect>
