<script lang="ts">
	import { DrawerTrigger as UiDrawerTrigger } from '@ui-sdk/svelte/drawer';
	import type { ComponentProps } from 'svelte';

	type Props = ComponentProps<typeof UiDrawerTrigger>;

	let { class: className, ...rest }: Props = $props();
</script>

<UiDrawerTrigger class={['mako-button', className]} {...rest} />
