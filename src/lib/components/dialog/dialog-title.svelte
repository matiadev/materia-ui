<script lang="ts">
	import { DialogTitle as UiDialogTitle } from '@ui-sdk/svelte/dialog';
	import type { ComponentProps } from 'svelte';

	type Props = ComponentProps<typeof UiDialogTitle>;

	let { class: className, ...rest }: Props = $props();
</script>

<UiDialogTitle class={['mako-dialog-title', className]} {...rest} />
