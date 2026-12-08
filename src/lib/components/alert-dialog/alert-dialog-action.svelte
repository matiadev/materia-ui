<script lang="ts">
	import { AlertDialogClose as UiAlertDialogClose } from '@ui-sdk/svelte/alert-dialog';
	import { playSound } from '../../sound/index.js';
	import type { ComponentProps } from 'svelte';

	type Props = Omit<ComponentProps<typeof UiAlertDialogClose>, 'value' | 'onclick'> & {
		onclick?: (event: MouseEvent) => void;
	};

	let { class: className, onclick, ...rest }: Props = $props();
</script>

<UiAlertDialogClose
	value="confirm"
	class={['mako-button', 'mako-button--ghost', className]}
	onclick={(event: MouseEvent) => {
		playSound('confirm');
		onclick?.(event);
	}}
	{...rest}
/>
