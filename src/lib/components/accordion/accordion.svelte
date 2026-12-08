<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type AccordionProps = {
		value?: string[];
		defaultValue?: string[];
		onValueChange?: (value: string[]) => void;
		multiple?: boolean;
		disabled?: boolean;
		class?: ClassValue;
		style?: string;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { Accordion as UiAccordion } from '@ui-sdk/svelte/accordion';
	import { playSound } from '../../sound/index.js';

	let {
		value = $bindable(),
		defaultValue,
		onValueChange,
		multiple,
		disabled,
		class: className,
		style,
		children
	}: AccordionProps = $props();
</script>

<UiAccordion
	bind:value
	defaultValue={value === undefined ? defaultValue : undefined}
	{multiple}
	{disabled}
	{style}
	class={['mako-window', 'mako-accordion', className]}
	onValueChange={(next) => {
		playSound(next.length > 0 ? 'confirm' : 'cancel');
		onValueChange?.(next);
	}}
>
	{@render children()}
</UiAccordion>
