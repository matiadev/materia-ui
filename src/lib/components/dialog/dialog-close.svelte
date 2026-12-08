<script lang="ts">
	import { DialogClose as UiDialogClose } from '@ui-sdk/svelte/dialog';
	import type { ComponentProps } from 'svelte';

	type Props = ComponentProps<typeof UiDialogClose>;

	let { class: className, ...rest }: Props = $props();
</script>

<UiDialogClose class={['mako-button', 'mako-button--ghost', className]} {...rest} />
