<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type CommandItemProps = {
		value: string;
		disabled?: boolean;
		icon?: Snippet;
		quantity?: string | number | Snippet;
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { ListboxItem } from '@ui-sdk/svelte/listbox';

	let { value, disabled, icon, quantity, class: className, children }: CommandItemProps = $props();
</script>

<ListboxItem {value} {disabled} class={['mako-list-item', className]}>
	{@render icon?.()}
	<span>{@render children()}</span>
	{#if quantity !== undefined}
		<span class="mako-list-item-qty">
			{#if typeof quantity === 'function'}{@render quantity()}{:else}{quantity}{/if}
		</span>
	{/if}
</ListboxItem>
