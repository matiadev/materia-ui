<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type CollapsibleTriggerProps = {
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { CollapsibleTrigger as UiCollapsibleTrigger } from '@ui-sdk/svelte/collapsible';

	let { class: className, children }: CollapsibleTriggerProps = $props();
</script>

<UiCollapsibleTrigger class={['mako-collapsible-trigger', className]}>
	<span>{@render children()}</span>
	<svg
		class="mako-accordion-caret"
		viewBox="0 0 6 9"
		width="10"
		height="15"
		shape-rendering="crispEdges"
		aria-hidden="true"
	>
		<rect x="0" y="0" width="1" height="9" fill="currentColor" />
		<rect x="1" y="1" width="1" height="7" fill="currentColor" />
		<rect x="2" y="2" width="1" height="5" fill="currentColor" />
		<rect x="3" y="3" width="1" height="3" fill="currentColor" />
		<rect x="4" y="4" width="1" height="1" fill="currentColor" />
	</svg>
</UiCollapsibleTrigger>
