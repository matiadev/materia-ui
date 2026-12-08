<script lang="ts">
	import { PopoverContent as UiPopoverContent } from '@ui-sdk/svelte/popover';
	import type { ComponentProps, Snippet } from 'svelte';

	type Props = Omit<ComponentProps<typeof UiPopoverContent>, 'children'> & {
		children?: Snippet;
	};

	let { class: className, children, ...rest }: Props = $props();
</script>

<UiPopoverContent
	sideOffset={8}
	class={['mako-window', 'mako-popover-content', className]}
	{...rest}
>
	{@render children?.()}
</UiPopoverContent>
