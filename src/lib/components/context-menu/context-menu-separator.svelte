<script module lang="ts">
	import type { ClassValue } from 'svelte/elements';

	export type ContextMenuSeparatorProps = {
		class?: ClassValue;
	};
</script>

<script lang="ts">
	import { MenuSeparator as UiMenuSeparator } from '@ui-sdk/svelte/menu';

	let { class: className }: ContextMenuSeparatorProps = $props();
</script>

<UiMenuSeparator class={['mako-separator', className]} />
