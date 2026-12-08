<script lang="ts">
	import { TooltipContent as UiTooltipContent } from '@ui-sdk/svelte/tooltip';
	import type { ComponentProps, Snippet } from 'svelte';

	type Props = Omit<ComponentProps<typeof UiTooltipContent>, 'children'> & {
		children?: Snippet;
	};

	let { class: className, children, ...rest }: Props = $props();
</script>

<UiTooltipContent
	sideOffset={8}
	class={['mako-window', 'mako-tooltip-content', className]}
	{...rest}
>
	{@render children?.()}
</UiTooltipContent>
