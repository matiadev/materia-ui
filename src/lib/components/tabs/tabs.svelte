<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type TabsProps = {
		value?: string | null;
		defaultValue?: string | null;
		onValueChange?: (value: string) => void;
		orientation?: 'horizontal' | 'vertical';
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { Tabs as UiTabs } from '@ui-sdk/svelte/tabs';
	import { playSound } from '../../sound/index.js';

	let {
		value = $bindable(),
		defaultValue,
		onValueChange,
		orientation = 'horizontal',
		class: className,
		children
	}: TabsProps = $props();
</script>

<UiTabs
	bind:value
	{defaultValue}
	{orientation}
	class={['mako-tabs', className]}
	onValueChange={(next) => {
		if (next != null) {
			playSound('cursor');
			onValueChange?.(next);
		}
	}}
>
	{@render children()}
</UiTabs>
