<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type TabsPanelProps = {
		value: string;
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { TabsPanel as UiTabsPanel } from '@ui-sdk/svelte/tabs';

	let { value, class: className, children }: TabsPanelProps = $props();
</script>

<UiTabsPanel {value} class={['mako-window', className]}>
	{@render children()}
</UiTabsPanel>
