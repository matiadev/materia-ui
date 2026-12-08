<script lang="ts">
	import {
		DrawerBackdrop as UiDrawerBackdrop,
		DrawerContent as UiDrawerContent
	} from '@ui-sdk/svelte/drawer';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	type Props = {
		frameless?: boolean;
		class?: ClassValue;
		children?: Snippet;
	};

	let { frameless = false, class: className, children }: Props = $props();
</script>

<UiDrawerBackdrop class="mako-drawer-backdrop" />
<UiDrawerContent
	class={[
		frameless ? 'mako-drawer-content--frameless' : 'mako-window',
		'mako-drawer-content',
		className
	]}
>
	{@render children?.()}
</UiDrawerContent>
