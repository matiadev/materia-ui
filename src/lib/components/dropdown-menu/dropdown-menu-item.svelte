<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type DropdownMenuItemProps = {
		value: string;
		disabled?: boolean;
		onSelect?: () => void;
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { MenuItem as UiMenuItem } from '@ui-sdk/svelte/menu';

	let { value, disabled, onSelect, class: className, children }: DropdownMenuItemProps = $props();
</script>

<UiMenuItem {value} {disabled} {onSelect} class={['mako-menu-item', className]}>
	{@render children()}
</UiMenuItem>
