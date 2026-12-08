<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type CommandListProps = {
		'aria-label'?: string;
		'aria-labelledby'?: string;
		value?: string | null;
		defaultValue?: string | null;
		onValueChange?: (value: string | null) => void;
		onHighlight?: (value: string | null) => void;
		orientation?: 'vertical' | 'horizontal';
		columns?: number;
		loop?: boolean;
		activation?: 'manual' | 'automatic';
		class?: ClassValue;
		style?: string;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { Listbox } from '@ui-sdk/svelte/listbox';
	import { playSound } from '../../sound/index.js';

	let {
		value = $bindable(),
		defaultValue,
		onValueChange,
		onHighlight,
		orientation = 'vertical',
		columns,
		loop = true,
		activation = 'manual',
		class: className,
		style,
		children,
		'aria-label': ariaLabel,
		'aria-labelledby': ariaLabelledBy
	}: CommandListProps = $props();

	const gridStyle = $derived(columns && columns > 1 ? `--mako-cols: ${columns}` : undefined);
</script>

<Listbox
	aria-label={ariaLabel}
	aria-labelledby={ariaLabelledBy}
	bind:value
	{defaultValue}
	{orientation}
	{loop}
	{activation}
	class={[
		'mako-list',
		orientation === 'horizontal' && 'mako-list--horizontal',
		columns && columns > 1 && 'mako-list--grid',
		className
	]}
	style={[gridStyle, style].filter(Boolean).join('; ') || undefined}
	onValueChange={(next: string | null) => {
		if (!Array.isArray(next)) {
			if (next != null) playSound('confirm');
			onValueChange?.(next);
		}
	}}
	onHighlight={(next: string | null) => {
		if (next != null) playSound('cursor');
		onHighlight?.(next);
	}}
>
	{@render children()}
</Listbox>
