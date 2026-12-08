<script lang="ts" module>
	import type { Snippet } from 'svelte';

	export type RadioGroupProps = {
		value?: string;
		defaultValue?: string;
		onValueChange?: (value: string) => void;
		orientation?: 'vertical' | 'horizontal';
		disabled?: boolean;
		'aria-label'?: string;
		class?: string;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { RadioGroup as UiRadioGroup } from '@ui-sdk/svelte/radio';
	import { playSound } from '../../sound/index.js';

	let {
		value = $bindable(),
		defaultValue,
		onValueChange,
		orientation = 'vertical',
		disabled,
		'aria-label': ariaLabel,
		class: className,
		children
	}: RadioGroupProps = $props();
</script>

<UiRadioGroup
	bind:value={() => value, (next) => (value = next ?? undefined)}
	{defaultValue}
	onValueChange={(next) => {
		if (next != null) {
			playSound('confirm');
			onValueChange?.(next);
		}
	}}
	data-orientation={orientation}
	{disabled}
	aria-label={ariaLabel}
	class={['mako-radio-group', className]}
>
	{@render children()}
</UiRadioGroup>
