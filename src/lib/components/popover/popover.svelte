<script lang="ts" module>
	import type { Snippet } from 'svelte';

	export type PopoverProps = {
		open?: boolean;
		defaultOpen?: boolean;
		onOpenChange?: (open: boolean) => void;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { Popover as UiPopover } from '@ui-sdk/svelte/popover';
	import { playSound } from '../../sound/index.js';

	let { open = $bindable(), defaultOpen, onOpenChange, children }: PopoverProps = $props();
</script>

<UiPopover
	bind:open
	{defaultOpen}
	onOpenChange={(next) => {
		playSound(next ? 'modalOpen' : 'cancel');
		onOpenChange?.(next);
	}}
>
	{@render children()}
</UiPopover>
