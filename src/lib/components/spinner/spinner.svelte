<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
		label?: string;
	}
</script>

<script lang="ts">
	let { label = 'Loading', class: className, children, ...rest }: SpinnerProps = $props();
</script>

<span role="status" aria-label={label} class={['mako-spinner', className]} {...rest}>
	<span class="mako-spinner-dot" aria-hidden="true"></span>
	<span class="mako-spinner-dot" aria-hidden="true"></span>
	<span class="mako-spinner-dot" aria-hidden="true"></span>
	{@render children?.()}
</span>
