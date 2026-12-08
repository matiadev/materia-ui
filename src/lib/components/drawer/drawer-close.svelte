<script lang="ts">
	import { DrawerClose as UiDrawerClose } from '@ui-sdk/svelte/drawer';
	import type { ComponentProps } from 'svelte';

	type Props = ComponentProps<typeof UiDrawerClose>;

	let { class: className, ...rest }: Props = $props();
</script>

<UiDrawerClose class={['mako-button', 'mako-button--ghost', className]} {...rest} />
