<script lang="ts">
	import { DialogTrigger as UiDialogTrigger } from '@ui-sdk/svelte/dialog';
	import type { ComponentProps } from 'svelte';

	type Props = ComponentProps<typeof UiDialogTrigger>;

	let { class: className, ...rest }: Props = $props();
</script>

<UiDialogTrigger class={['mako-button', className]} {...rest} />
