<script module lang="ts">
	import type { ComponentProps } from 'svelte';
	import { MenuTrigger as UiMenuTriggerBase } from '@ui-sdk/svelte/menu';

	export type DropdownMenuTriggerProps = ComponentProps<typeof UiMenuTriggerBase>;
</script>

<script lang="ts">
	import { MenuTrigger as UiMenuTrigger } from '@ui-sdk/svelte/menu';

	let { class: className, ...rest }: DropdownMenuTriggerProps = $props();
</script>

<UiMenuTrigger {...rest} class={['mako-button', className]} />
