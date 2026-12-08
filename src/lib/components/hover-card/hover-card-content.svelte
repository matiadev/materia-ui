<script lang="ts">
	import { HoverCardContent as UiHoverCardContent } from '@ui-sdk/svelte/hover-card';
	import type { ComponentProps, Snippet } from 'svelte';

	type Props = Omit<ComponentProps<typeof UiHoverCardContent>, 'children'> & {
		children?: Snippet;
	};

	let { class: className, children, ...rest }: Props = $props();
</script>

<UiHoverCardContent
	sideOffset={8}
	class={['mako-window', 'mako-hover-content', className]}
	{...rest}
>
	{@render children?.()}
</UiHoverCardContent>
