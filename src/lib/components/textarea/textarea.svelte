<script lang="ts" module>
	import type { ComponentProps } from 'svelte';
	import { Textarea as UiTextareaBase } from '@ui-sdk/svelte/textarea';

	export type TextareaProps = ComponentProps<typeof UiTextareaBase>;
</script>

<script lang="ts">
	import { Textarea as UiTextarea } from '@ui-sdk/svelte/textarea';

	let { value = $bindable(), class: className, ...rest }: TextareaProps = $props();
</script>

<UiTextarea bind:value class={['mako-textarea', className]} {...rest} />
