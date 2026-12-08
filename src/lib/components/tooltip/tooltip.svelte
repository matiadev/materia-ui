<script lang="ts" module>
	import type { Snippet } from 'svelte';

	export type TooltipProps = {
		open?: boolean;
		defaultOpen?: boolean;
		onOpenChange?: (open: boolean) => void;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { Tooltip as UiTooltip } from '@ui-sdk/svelte/tooltip';

	let { open = $bindable(), defaultOpen, onOpenChange, children }: TooltipProps = $props();
</script>

<UiTooltip bind:open {defaultOpen} onOpenChange={(next) => onOpenChange?.(next)}>
	{@render children()}
</UiTooltip>
