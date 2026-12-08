<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type CollapsibleProps = {
		open?: boolean;
		defaultOpen?: boolean;
		onOpenChange?: (open: boolean) => void;
		disabled?: boolean;
		class?: ClassValue;
		style?: string;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { Collapsible as UiCollapsible } from '@ui-sdk/svelte/collapsible';
	import { playSound } from '../../sound/index.js';

	let {
		open = $bindable(),
		defaultOpen,
		onOpenChange,
		disabled,
		class: className,
		style,
		children
	}: CollapsibleProps = $props();
</script>

<UiCollapsible
	bind:open
	defaultOpen={open === undefined ? defaultOpen : undefined}
	{disabled}
	{style}
	class={['mako-window', 'mako-collapsible', className]}
	onOpenChange={(next) => {
		playSound(next ? 'confirm' : 'cancel');
		onOpenChange?.(next);
	}}
>
	{@render children()}
</UiCollapsible>
