<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type DropdownMenuLabelProps = {
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	let { class: className, children }: DropdownMenuLabelProps = $props();
</script>

<div role="presentation" class={['mako-menu-label', className]}>
	{@render children()}
</div>
