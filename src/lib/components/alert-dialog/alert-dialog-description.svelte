<script lang="ts">
	import { AlertDialogDescription as UiAlertDialogDescription } from '@ui-sdk/svelte/alert-dialog';
	import type { ComponentProps } from 'svelte';

	type Props = ComponentProps<typeof UiAlertDialogDescription>;

	let { class: className, ...rest }: Props = $props();
</script>

<UiAlertDialogDescription class={['mako-dialog-body', className]} {...rest} />
