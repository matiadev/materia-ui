<script lang="ts" module>
	import type { Snippet } from 'svelte';

	export type ToggleGroupProps = {
		value?: string[];
		defaultValue?: string[];
		onValueChange?: (value: string[]) => void;
		multiple?: boolean;
		disabled?: boolean;
		'aria-label'?: string;
		class?: string;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { ToggleGroup as UiToggleGroup } from '@ui-sdk/svelte/toggle';
	import { playSound } from '../../sound/index.js';

	let {
		value = $bindable(),
		defaultValue,
		onValueChange,
		multiple = false,
		disabled,
		'aria-label': ariaLabel,
		class: className,
		children
	}: ToggleGroupProps = $props();
</script>

<UiToggleGroup
	bind:value
	defaultValue={value === undefined ? defaultValue : undefined}
	onValueChange={(next) => {
		playSound(next.length > 0 ? 'toggleOn' : 'toggleOff');
		onValueChange?.(next);
	}}
	{multiple}
	{disabled}
	aria-label={ariaLabel}
	class={['mako-toggle-group', className]}
>
	{@render children()}
</UiToggleGroup>
