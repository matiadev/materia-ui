<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
		width?: number | string;
		height?: number | string;
	}
</script>

<script lang="ts">
	let { width, height = 20, class: className, style, children, ...rest }: SkeletonProps = $props();

	function toCssSize(value: number | string): string {
		return typeof value === 'number' ? `${value}px` : value;
	}

	const sizeStyle = $derived(
		[
			width !== undefined ? `width: ${toCssSize(width)}` : '',
			height !== undefined ? `height: ${toCssSize(height)}` : ''
		]
			.filter(Boolean)
			.join('; ')
	);

	const styleAttr = $derived([sizeStyle, style].filter(Boolean).join('; '));
</script>

<span
	aria-hidden="true"
	class={['mako-skeleton', className]}
	style={styleAttr || undefined}
	{...rest}
>
	{@render children?.()}
</span>
