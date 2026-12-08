<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { playSound } from '../../sound/index.js';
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

<button
	type="button"
	aria-expanded={isOpen}
	data-open={isOpen ? '' : undefined}
	class={['mako-navmenu-trigger', className]}
	onclick={() => {
		playSound(isOpen ? 'cancel' : 'confirm');
		nav.setOpenId(isOpen ? null : getItemId());
	}}
>
	<span>{@render children()}</span>
	<svg
		viewBox="0 0 9 6"
		width="12"
		height="8"
		shape-rendering="crispEdges"
		aria-hidden="true"
		style:color="var(--mako-ink-label)"
		style:filter="drop-shadow(2px 2px 0 #000)"
		style:transform={isOpen ? 'rotate(180deg)' : undefined}
	>
		<rect x="0" y="0" width="9" height="1" fill="currentColor" />
		<rect x="1" y="1" width="7" height="1" fill="currentColor" />
		<rect x="2" y="2" width="5" height="1" fill="currentColor" />
		<rect x="3" y="3" width="3" height="1" fill="currentColor" />
		<rect x="4" y="4" width="1" height="1" fill="currentColor" />
	</svg>
</button>
