<script lang="ts">
	import { TooltipTrigger as UiTooltipTrigger } from '@ui-sdk/svelte/tooltip';
	import type { ComponentProps } from 'svelte';

	type Props = ComponentProps<typeof UiTooltipTrigger>;

	let { ...rest }: Props = $props();
</script>

<UiTooltipTrigger {...rest} />
