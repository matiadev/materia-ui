<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export interface CursorProps extends HTMLAttributes<HTMLSpanElement> {
		animated?: boolean;
	}
</script>

<script lang="ts">
	let { animated = true, class: className, children, ...rest }: CursorProps = $props();
</script>

<span
	aria-hidden="true"
	class={['mako-cursor', animated && 'mako-cursor--animated', className]}
	{...rest}
>
	{@render children?.()}
</span>
