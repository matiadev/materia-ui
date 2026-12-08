<script lang="ts">
	import {
		AlertDialogBackdrop as UiAlertDialogBackdrop,
		AlertDialogContent as UiAlertDialogContent
	} from '@ui-sdk/svelte/alert-dialog';
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	type Props = HTMLAttributes<HTMLDivElement> & {
		children?: Snippet;
	};

	let { class: className, children, ...rest }: Props = $props();
</script>

<UiAlertDialogBackdrop class="mako-dialog-backdrop" />
<UiAlertDialogContent class={['mako-window', 'mako-dialog-content', className]} {...rest}>
	{@render children?.()}
</UiAlertDialogContent>
