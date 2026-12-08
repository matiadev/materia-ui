<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { setItemIdContext } from './navigation-menu-context.js';

	interface Props {
		value: string;
		class?: ClassValue;
		children: Snippet;
	}

	let { value, class: className, children }: Props = $props();

	setItemIdContext(() => value);
</script>

<div class={['mako-navmenu-item', className]}>
	{@render children()}
</div>
