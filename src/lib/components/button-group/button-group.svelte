<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
		orientation?: 'horizontal' | 'vertical';
	}
</script>

<script lang="ts">
	let {
		orientation = 'horizontal',
		class: className,
		children,
		...rest
	}: ButtonGroupProps = $props();
</script>

<div role="group" data-orientation={orientation} class={['mako-button-group', className]} {...rest}>
	{@render children?.()}
</div>
