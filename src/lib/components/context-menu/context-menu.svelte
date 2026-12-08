<script module lang="ts">
	import type { Snippet } from 'svelte';

	export type ContextMenuProps = {
		onAction?: (value: string) => void;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { Menu as UiMenu } from '@ui-sdk/svelte/menu';
	import { playSound } from '../../sound/index.js';

	let { onAction, children }: ContextMenuProps = $props();
</script>

<UiMenu
	onAction={(val) => {
		playSound('confirm');
		onAction?.(val);
	}}
>
	{@render children()}
</UiMenu>
