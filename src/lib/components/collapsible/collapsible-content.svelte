<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type CollapsibleContentProps = {
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { CollapsiblePanel as UiCollapsiblePanel } from '@ui-sdk/svelte/collapsible';

	let { class: className, children }: CollapsibleContentProps = $props();
</script>

<UiCollapsiblePanel class={['mako-collapsible-panel', className]}>
	{@render children()}
</UiCollapsiblePanel>
