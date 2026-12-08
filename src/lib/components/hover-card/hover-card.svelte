<script lang="ts" module>
	import type { Snippet } from 'svelte';

	export type HoverCardProps = {
		open?: boolean;
		defaultOpen?: boolean;
		onOpenChange?: (open: boolean) => void;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { HoverCard as UiHoverCard } from '@ui-sdk/svelte/hover-card';

	let { open = $bindable(), defaultOpen, onOpenChange, children }: HoverCardProps = $props();
</script>

<UiHoverCard
	bind:open
	defaultOpen={open === undefined ? defaultOpen : undefined}
	onOpenChange={(next) => onOpenChange?.(next)}
>
	{@render children()}
</UiHoverCard>
