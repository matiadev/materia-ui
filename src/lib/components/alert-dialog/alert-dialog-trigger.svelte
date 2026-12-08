<script lang="ts">
	import { AlertDialogTrigger as UiAlertDialogTrigger } from '@ui-sdk/svelte/alert-dialog';
	import type { ComponentProps } from 'svelte';

	type Props = ComponentProps<typeof UiAlertDialogTrigger>;

	let { class: className, ...rest }: Props = $props();
</script>

<UiAlertDialogTrigger class={['mako-button', className]} {...rest} />
