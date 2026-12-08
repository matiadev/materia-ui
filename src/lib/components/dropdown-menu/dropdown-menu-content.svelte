<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type DropdownMenuContentProps = {
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { MenuContent as UiMenuContent } from '@ui-sdk/svelte/menu';

	let { class: className, children }: DropdownMenuContentProps = $props();
</script>

<UiMenuContent sideOffset={6} class={['mako-window', 'mako-menu-content', className]}>
	{@render children()}
</UiMenuContent>
