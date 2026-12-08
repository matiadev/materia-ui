<script lang="ts">
	import { AlertDialogTitle as UiAlertDialogTitle } from '@ui-sdk/svelte/alert-dialog';
	import type { ComponentProps } from 'svelte';

	type Props = ComponentProps<typeof UiAlertDialogTitle>;

	let { class: className, ...rest }: Props = $props();
</script>

<UiAlertDialogTitle class={['mako-dialog-title', className]} {...rest} />
