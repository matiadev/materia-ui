<script lang="ts" module>
	import type { Snippet } from 'svelte';
	import type { WindowProps } from '../window/index.js';

	export type DialogBoxProps = Omit<WindowProps, 'children'> & {
		speaker?: string;
		text: string;
		typewriter?: boolean;
		speedMs?: number;
		children?: Snippet;
	};
</script>

<script lang="ts">
	import { untrack } from 'svelte';
	import { Window } from '../window/index.js';

	let {
		speaker,
		text,
		typewriter = false,
		speedMs = 24,
		children,
		...rest
	}: DialogBoxProps = $props();

	let visibleCount = $state(untrack(() => (typewriter ? 0 : text.length)));

	$effect(() => {
		if (!typewriter) {
			visibleCount = text.length;
			return;
		}
		const reduced =
			typeof window !== 'undefined' &&
			window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
		if (reduced) {
			visibleCount = text.length;
			return;
		}
		visibleCount = 0;
		const id = window.setInterval(() => {
			if (visibleCount >= text.length) {
				window.clearInterval(id);
				return;
			}
			visibleCount += 1;
		}, speedMs);
		return () => window.clearInterval(id);
	});

	const shown = $derived(visibleCount < text.length ? text.slice(0, visibleCount) : text);
</script>

<Window
	onclick={() => {
		if (visibleCount < text.length) visibleCount = text.length;
	}}
	{...rest}
>
	{#if speaker}
		<div class="mako-dialog-title">{speaker}</div>
	{/if}
	<p class="mako-dialog-body">{shown}</p>
	{@render children?.()}
</Window>
