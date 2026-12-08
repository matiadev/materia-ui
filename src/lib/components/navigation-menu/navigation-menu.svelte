<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { playSound } from '../../sound/index.js';
	import { setNavContext } from './navigation-menu-context.js';

	interface Props {
		'aria-label'?: string;
		class?: ClassValue;
		children: Snippet;
	}

	let { 'aria-label': ariaLabel = 'Main navigation', class: className, children }: Props = $props();

	let openId = $state<string | null>(null);
	let navEl = $state<HTMLElement>();

	setNavContext({
		get openId() {
			return openId;
		},
		setOpenId(id: string | null) {
			openId = id;
		}
	});

	$effect(() => {
		if (!openId) return;
		const onPointerDown = (e: PointerEvent) => {
			if (navEl && !navEl.contains(e.target as Node)) {
				openId = null;
			}
		};
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				playSound('cancel');
				openId = null;
			}
		};
		document.addEventListener('pointerdown', onPointerDown);
		document.addEventListener('keydown', onKeyDown);
		return () => {
			document.removeEventListener('pointerdown', onPointerDown);
			document.removeEventListener('keydown', onKeyDown);
		};
	});
</script>

<nav bind:this={navEl} aria-label={ariaLabel} class={['mako-window', 'mako-navmenu', className]}>
	{@render children()}
</nav>
