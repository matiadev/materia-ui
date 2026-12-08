<script module lang="ts">
	import type { Snippet } from 'svelte';

	export type DropdownMenuProps = {
		open?: boolean;
		defaultOpen?: boolean;
		onOpenChange?: (open: boolean) => void;
		onAction?: (value: string) => void;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { Menu as UiMenu } from '@ui-sdk/svelte/menu';
	import { playSound } from '../../sound/index.js';

	let {
		open = $bindable(),
		defaultOpen,
		onOpenChange,
		onAction,
		children
	}: DropdownMenuProps = $props();
</script>

<UiMenu
	bind:open
	{defaultOpen}
	onOpenChange={(next) => {
		playSound(next ? 'cursor' : 'cancel');
		onOpenChange?.(next);
	}}
	onAction={(val) => {
		playSound('confirm');
		onAction?.(val);
	}}
>
	{@render children()}
</UiMenu>
