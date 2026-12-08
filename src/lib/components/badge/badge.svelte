<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export type BadgeVariant = 'default' | 'cyan' | 'yellow' | 'destructive';

	export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
		variant?: BadgeVariant;
	}
</script>

<script lang="ts">
	let { variant = 'default', class: className, children, ...rest }: BadgeProps = $props();
</script>

<span
	class={['mako-badge', variant !== 'default' && `mako-badge--${variant}`, className]}
	{...rest}
>
	{@render children?.()}
</span>
