<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type TabsListProps = {
		'aria-label'?: string;
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { TabsList as UiTabsList } from '@ui-sdk/svelte/tabs';

	let { 'aria-label': ariaLabel, class: className, children }: TabsListProps = $props();
</script>

<UiTabsList aria-label={ariaLabel} class={['mako-window', 'mako-tabs-list', className]}>
	{@render children()}
</UiTabsList>
