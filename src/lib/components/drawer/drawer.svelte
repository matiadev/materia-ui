<script lang="ts" module>
	import type { Snippet } from 'svelte';

	export type DrawerSide = 'left' | 'right' | 'top' | 'bottom';

	export type DrawerProps = {
		open?: boolean;
		defaultOpen?: boolean;
		onOpenChange?: (open: boolean) => void;
		side?: DrawerSide;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { Drawer as UiDrawer } from '@ui-sdk/svelte/drawer';
	import { playSound } from '../../sound/index.js';

	let {
		open = $bindable(),
		defaultOpen,
		onOpenChange,
		side = 'right',
		children
	}: DrawerProps = $props();
</script>

<UiDrawer
	bind:open
	defaultOpen={open === undefined ? defaultOpen : undefined}
	{side}
	onOpenChange={(next) => {
		playSound(next ? 'modalOpen' : 'cancel');
		onOpenChange?.(next);
	}}
>
	{@render children()}
</UiDrawer>
