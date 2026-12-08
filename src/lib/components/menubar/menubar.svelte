<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type MenubarProps = {
		'aria-label'?: string;
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { Menubar as UiMenubar } from '@ui-sdk/svelte/menubar';

	let { 'aria-label': ariaLabel = 'Menu bar', class: className, children }: MenubarProps = $props();
</script>

<UiMenubar aria-label={ariaLabel} class={['mako-window', 'mako-menubar', className]}>
	{@render children()}
</UiMenubar>
