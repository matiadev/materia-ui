<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export type CardFooterProps = HTMLAttributes<HTMLDivElement>;
</script>

<script lang="ts">
	let { class: className, children, ...rest }: CardFooterProps = $props();
</script>

<div class={['mako-card-footer', className]} {...rest}>{@render children?.()}</div>
