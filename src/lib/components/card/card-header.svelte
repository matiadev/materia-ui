<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export type CardHeaderProps = HTMLAttributes<HTMLDivElement>;
</script>

<script lang="ts">
	let { class: className, children, ...rest }: CardHeaderProps = $props();
</script>

<div class={['mako-card-header', className]} {...rest}>{@render children?.()}</div>
