<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type AccordionItemProps = {
		value: string;
		disabled?: boolean;
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { AccordionItem as UiAccordionItem } from '@ui-sdk/svelte/accordion';

	let { value, disabled, class: className, children }: AccordionItemProps = $props();
</script>

<UiAccordionItem {value} {disabled} class={['mako-accordion-item', className]}>
	{@render children()}
</UiAccordionItem>
