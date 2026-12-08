<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { getItemIdContext, getNavContext } from './navigation-menu-context.js';

	interface Props {
		class?: ClassValue;
		children: Snippet;
	}

	let { class: className, children }: Props = $props();

	const nav = getNavContext();
	const getItemId = getItemIdContext();
	const isOpen = $derived(nav.openId === getItemId());
</script>

{#if isOpen}
	<div class={['mako-window', 'mako-navmenu-panel', className]}>
		{@render children()}
	</div>
{/if}
