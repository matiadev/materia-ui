<script module lang="ts">
	import type { ComponentProps, Snippet } from 'svelte';
	import { SelectTrigger as UiSelectTriggerBase } from '@ui-sdk/svelte/select';

	export type SelectTriggerProps = Omit<ComponentProps<typeof UiSelectTriggerBase>, 'children'> & {
		children?: Snippet;
	};
</script>

<script lang="ts">
	import { SelectTrigger as UiSelectTrigger } from '@ui-sdk/svelte/select';

	let { class: className, children, ...rest }: SelectTriggerProps = $props();
</script>

<UiSelectTrigger {...rest} class={['mako-select-trigger', className]}>
	{@render children?.()}
	<svg
		class="mako-select-caret"
		viewBox="0 0 9 6"
		width="15"
		height="10"
		shape-rendering="crispEdges"
		aria-hidden="true"
	>
		<rect x="0" y="0" width="9" height="1" fill="currentColor" />
		<rect x="1" y="1" width="7" height="1" fill="currentColor" />
		<rect x="2" y="2" width="5" height="1" fill="currentColor" />
		<rect x="3" y="3" width="3" height="1" fill="currentColor" />
		<rect x="4" y="4" width="1" height="1" fill="currentColor" />
	</svg>
</UiSelectTrigger>
