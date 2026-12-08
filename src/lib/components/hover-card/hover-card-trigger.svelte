<script lang="ts">
	import { HoverCardTrigger as UiHoverCardTrigger } from '@ui-sdk/svelte/hover-card';
	import type { ComponentProps } from 'svelte';

	type Props = ComponentProps<typeof UiHoverCardTrigger>;

	let { class: className, ...rest }: Props = $props();
</script>

<UiHoverCardTrigger class={['mako-hover-trigger', className]} {...rest} />
