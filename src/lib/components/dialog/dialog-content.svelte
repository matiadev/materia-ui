<script lang="ts" module>
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	export type DialogContentProps = HTMLAttributes<HTMLDivElement> & {
		showBackdrop?: boolean;
		children?: Snippet;
	};
</script>

<script lang="ts">
	import {
		DialogBackdrop as UiDialogBackdrop,
		DialogContent as UiDialogContent
	} from '@ui-sdk/svelte/dialog';

	let { showBackdrop = true, class: className, children, ...rest }: DialogContentProps = $props();
</script>

{#if showBackdrop}
	<UiDialogBackdrop class="mako-dialog-backdrop" />
{/if}
<UiDialogContent class={['mako-window', 'mako-dialog-content', className]} {...rest}>
	{@render children?.()}
</UiDialogContent>
