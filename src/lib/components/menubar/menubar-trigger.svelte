<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type MenubarTriggerProps = {
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { MenuTrigger as UiMenuTrigger } from '@ui-sdk/svelte/menu';

	let { class: className, children }: MenubarTriggerProps = $props();
</script>

<UiMenuTrigger class={['mako-menubar-trigger', className]}>
	{@render children()}
</UiMenuTrigger>
