<script lang="ts">
	import { DialogDescription as UiDialogDescription } from '@ui-sdk/svelte/dialog';
	import type { ComponentProps } from 'svelte';

	type Props = ComponentProps<typeof UiDialogDescription>;

	let { class: className, ...rest }: Props = $props();
</script>

<UiDialogDescription class={['mako-dialog-body', className]} {...rest} />
