<script lang="ts" module>
	import type { ComponentProps, Snippet } from 'svelte';
	import { Input as UiInputBase } from '@ui-sdk/svelte/input';

	export interface InputProps extends Omit<
		ComponentProps<typeof UiInputBase>,
		'value' | 'defaultValue' | 'children'
	> {
		value?: string;
		defaultValue?: string;
		children?: Snippet;
	}
</script>

<script lang="ts">
	import { Input as UiInput } from '@ui-sdk/svelte/input';

	let { class: className, value = $bindable(), ...rest }: InputProps = $props();
</script>

<UiInput class={['mako-input', className]} bind:value {...rest} />
