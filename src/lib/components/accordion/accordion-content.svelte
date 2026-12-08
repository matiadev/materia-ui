<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type AccordionContentProps = {
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { AccordionPanel as UiAccordionPanel } from '@ui-sdk/svelte/accordion';

	let { class: className, children }: AccordionContentProps = $props();
</script>

<UiAccordionPanel class={['mako-accordion-panel', className]}>
	{@render children()}
</UiAccordionPanel>
