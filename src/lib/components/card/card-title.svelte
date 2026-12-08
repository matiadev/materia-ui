<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export type CardTitleProps = HTMLAttributes<HTMLHeadingElement>;
</script>

<script lang="ts">
	let { class: className, children, ...rest }: CardTitleProps = $props();
</script>

<h3 class={['mako-card-title', className]} {...rest}>{@render children?.()}</h3>
