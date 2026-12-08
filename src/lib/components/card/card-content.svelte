<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export type CardContentProps = HTMLAttributes<HTMLDivElement>;
</script>

<script lang="ts">
	let { class: className, children, ...rest }: CardContentProps = $props();
</script>

<div class={['mako-card-content', className]} {...rest}>{@render children?.()}</div>
