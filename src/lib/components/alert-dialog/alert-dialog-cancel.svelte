<script lang="ts">
	import { AlertDialogClose as UiAlertDialogClose } from '@ui-sdk/svelte/alert-dialog';
	import type { ComponentProps } from 'svelte';

	type Props = Omit<ComponentProps<typeof UiAlertDialogClose>, 'value'>;

	let { class: className, ...rest }: Props = $props();
</script>

<UiAlertDialogClose
	value="cancel"
	class={['mako-button', 'mako-button--ghost', className]}
	{...rest}
/>
