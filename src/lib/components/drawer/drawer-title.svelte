<script lang="ts">
	import { DrawerTitle as UiDrawerTitle } from '@ui-sdk/svelte/drawer';
	import type { ComponentProps } from 'svelte';

	type Props = ComponentProps<typeof UiDrawerTitle>;

	let { class: className, ...rest }: Props = $props();
</script>

<UiDrawerTitle class={['mako-drawer-title', className]} {...rest} />
