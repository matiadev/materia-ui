<script lang="ts">
	import { PopoverClose as UiPopoverClose } from '@ui-sdk/svelte/popover';
	import type { ComponentProps } from 'svelte';

	type Props = ComponentProps<typeof UiPopoverClose>;

	let { class: className, ...rest }: Props = $props();
</script>

<UiPopoverClose class={['mako-button', 'mako-button--ghost', className]} {...rest} />
