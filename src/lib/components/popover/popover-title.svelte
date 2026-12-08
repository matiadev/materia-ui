<script lang="ts">
	import { PopoverTitle as UiPopoverTitle } from '@ui-sdk/svelte/popover';
	import type { ComponentProps } from 'svelte';

	type Props = ComponentProps<typeof UiPopoverTitle>;

	let { class: className, ...rest }: Props = $props();
</script>

<UiPopoverTitle class={['mako-popover-title', className]} {...rest} />
