<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type SelectContentProps = {
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { SelectContent as UiSelectContent } from '@ui-sdk/svelte/select';

	let { class: className, children }: SelectContentProps = $props();
</script>

<UiSelectContent sideOffset={4} class={['mako-window', 'mako-select-content', className]}>
	{@render children()}
</UiSelectContent>
