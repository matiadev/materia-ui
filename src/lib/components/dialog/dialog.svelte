<script lang="ts" module>
	import type { Snippet } from 'svelte';

	export type DialogProps = {
		open?: boolean;
		defaultOpen?: boolean;
		onOpenChange?: (open: boolean) => void;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { Dialog as UiDialog } from '@ui-sdk/svelte/dialog';
	import { playSound } from '../../sound/index.js';

	let { open = $bindable(), defaultOpen, onOpenChange, children }: DialogProps = $props();
</script>

<UiDialog
	bind:open
	{defaultOpen}
	onOpenChange={(next) => {
		playSound(next ? 'modalOpen' : 'cancel');
		onOpenChange?.(next);
	}}
>
	{@render children()}
</UiDialog>
