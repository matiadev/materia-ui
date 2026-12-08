<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type ContextMenuTriggerProps = {
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { MenuContextTrigger as UiMenuContextTrigger } from '@ui-sdk/svelte/menu';

	let { class: className, children }: ContextMenuTriggerProps = $props();
</script>

<UiMenuContextTrigger tabindex={0} class={['mako-context-trigger', className]}>
	{@render children()}
</UiMenuContextTrigger>
