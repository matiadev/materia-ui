<script lang="ts" module>
	import type { Snippet } from 'svelte';

	export type AlertDialogProps = {
		open?: boolean;
		defaultOpen?: boolean;
		onOpenChange?: (open: boolean) => void;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { AlertDialog as UiAlertDialog } from '@ui-sdk/svelte/alert-dialog';
	import { playSound } from '../../sound/index.js';

	let { open = $bindable(), defaultOpen, onOpenChange, children }: AlertDialogProps = $props();
</script>

<UiAlertDialog
	bind:open
	{defaultOpen}
	onOpenChange={(next) => {
		playSound(next ? 'modalOpen' : 'cancel');
		onOpenChange?.(next);
	}}
>
	{@render children()}
</UiAlertDialog>
