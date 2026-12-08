<script lang="ts">
	import { Label as UiLabel } from '@ui-sdk/svelte/label';
	import type { LabelProps } from './types.js';

	let { class: className, children, ...rest }: LabelProps = $props();
</script>

<UiLabel class={['mako-field-label', className]} {...rest}>
	{@render children?.()}
</UiLabel>
