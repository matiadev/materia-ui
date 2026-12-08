<script lang="ts">
	import { PopoverDescription as UiPopoverDescription } from '@ui-sdk/svelte/popover';
	import type { ComponentProps } from 'svelte';

	type Props = ComponentProps<typeof UiPopoverDescription>;

	let { class: className, ...rest }: Props = $props();
</script>

<UiPopoverDescription class={['mako-popover-desc', className]} {...rest} />
