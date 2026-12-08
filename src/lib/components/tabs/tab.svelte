<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type TabProps = {
		value: string;
		disabled?: boolean;
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { TabsTab as UiTabsTab } from '@ui-sdk/svelte/tabs';

	let { value, disabled, class: className, children }: TabProps = $props();
</script>

<UiTabsTab {value} {disabled} class={['mako-tabs-tab', className]}>
	{@render children()}
</UiTabsTab>
