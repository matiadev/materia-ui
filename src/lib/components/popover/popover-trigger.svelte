<script lang="ts">
	import { PopoverTrigger as UiPopoverTrigger } from '@ui-sdk/svelte/popover';
	import type { ComponentProps } from 'svelte';

	type Props = ComponentProps<typeof UiPopoverTrigger>;

	let { class: className, ...rest }: Props = $props();
</script>

<UiPopoverTrigger class={['mako-button', className]} {...rest} />
