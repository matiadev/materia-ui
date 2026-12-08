<script lang="ts">
	import { DrawerDescription as UiDrawerDescription } from '@ui-sdk/svelte/drawer';
	import type { ComponentProps } from 'svelte';

	type Props = ComponentProps<typeof UiDrawerDescription>;

	let { class: className, ...rest }: Props = $props();
</script>

<UiDrawerDescription class={['mako-drawer-desc', className]} {...rest} />
