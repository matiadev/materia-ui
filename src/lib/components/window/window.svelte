<script lang="ts">
	import type { WindowProps } from './types.js';

	let {
		corners,
		compact,
		flush,
		badge,
		class: className,
		style,
		children,
		...rest
	}: WindowProps = $props();

	const cornerStyle = $derived(
		corners
			? `--mako-win-tl: ${corners[0]}; --mako-win-tr: ${corners[1]}; --mako-win-bl: ${corners[2]}; --mako-win-br: ${corners[3]};`
			: ''
	);

	const styleAttr = $derived([cornerStyle, style].filter(Boolean).join(' '));
</script>

<div
	class={[
		'mako-window',
		compact && 'mako-window--compact',
		flush && 'mako-window--flush',
		badge && 'mako-window-badge',
		className
	]}
	style={styleAttr || undefined}
	{...rest}
>
	{@render children?.()}
</div>
