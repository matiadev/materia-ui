<script lang="ts" module>
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export interface ResizablePanelGroupProps {
		direction?: 'horizontal' | 'vertical';
		defaultSplit?: number;
		minSplit?: number;
		maxSplit?: number;
		bareFirst?: boolean;
		bareSecond?: boolean;
		class?: ClassValue;
		style?: string;
		first: Snippet;
		second: Snippet;
	}
</script>

<script lang="ts">
	import { untrack } from 'svelte';
	import { playSound } from '../../sound/index.js';

	let {
		direction = 'horizontal',
		defaultSplit = 45,
		minSplit = 20,
		maxSplit = 80,
		bareFirst = false,
		bareSecond = false,
		class: className,
		style,
		first,
		second
	}: ResizablePanelGroupProps = $props();

	let split = $state(untrack(() => defaultSplit));
	let containerEl = $state<HTMLDivElement>();

	const clamp = (val: number) => Math.max(minSplit, Math.min(maxSplit, val));

	function startDrag(e: PointerEvent) {
		e.preventDefault();
		const el = containerEl;
		if (!el) return;
		const rect = el.getBoundingClientRect();
		const onMove = (ev: PointerEvent) => {
			const ratio =
				direction === 'horizontal'
					? ((ev.clientX - rect.left) / rect.width) * 100
					: ((ev.clientY - rect.top) / rect.height) * 100;
			split = clamp(Math.round(ratio));
		};
		const onUp = () => {
			window.removeEventListener('pointermove', onMove);
			window.removeEventListener('pointerup', onUp);
		};
		window.addEventListener('pointermove', onMove);
		window.addEventListener('pointerup', onUp);
	}

	function onKeyDown(e: KeyboardEvent) {
		const dec = direction === 'horizontal' ? 'ArrowLeft' : 'ArrowUp';
		const inc = direction === 'horizontal' ? 'ArrowRight' : 'ArrowDown';
		if (e.key === dec) {
			e.preventDefault();
			playSound('cursor');
			split = clamp(split - 5);
		} else if (e.key === inc) {
			e.preventDefault();
			playSound('cursor');
			split = clamp(split + 5);
		}
	}
</script>

<div
	bind:this={containerEl}
	data-direction={direction}
	class={['mako-resizable', className]}
	{style}
>
	<div
		class={bareFirst ? 'mako-resizable-panel--bare' : 'mako-window mako-resizable-panel'}
		style:flex="0 0 calc({split}% - 5px)"
	>
		{@render first()}
	</div>
	<div
		role="separator"
		tabindex={0}
		aria-orientation={direction === 'horizontal' ? 'vertical' : 'horizontal'}
		aria-valuenow={split}
		aria-valuemin={minSplit}
		aria-valuemax={maxSplit}
		aria-label="Resize panels"
		class="mako-resizable-handle"
		onpointerdown={startDrag}
		onkeydown={onKeyDown}
	></div>
	<div
		class={bareSecond ? 'mako-resizable-panel--bare' : 'mako-window mako-resizable-panel'}
		style:flex="1"
	>
		{@render second()}
	</div>
</div>
