<script module lang="ts">
	import type { Snippet } from 'svelte';

	export type DropdownMenuGroupProps = {
		children: Snippet;
	};
</script>

<script lang="ts">
	import { MenuGroup as UiMenuGroup } from '@ui-sdk/svelte/menu';

	let { children }: DropdownMenuGroupProps = $props();
</script>

<UiMenuGroup>
	{@render children()}
</UiMenuGroup>
