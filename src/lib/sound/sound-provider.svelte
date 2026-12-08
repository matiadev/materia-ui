<script lang="ts" module>
	import type { Snippet } from 'svelte';

	export interface SoundProviderProps {
		enabled?: boolean;
		defaultEnabled?: boolean;
		onEnabledChange?: (enabled: boolean) => void;
		volume?: number;
		autoCursorSound?: boolean;
		children: Snippet;
	}
</script>

<script lang="ts">
	import { untrack } from 'svelte';
	import {
		CURSOR_SELECTOR,
		createPlayer,
		getActivePlayer,
		getAudioContext,
		preloadSounds,
		setActivePlayer
	} from './engine.js';
	import { setSoundContext } from './sound-context.js';

	let {
		enabled = $bindable(),
		defaultEnabled = true,
		onEnabledChange,
		volume: initialVolume = 0.38,
		autoCursorSound = true,
		children
	}: SoundProviderProps = $props();

	let uncontrolledEnabled = $state(untrack(() => defaultEnabled));
	let volume = $state(untrack(() => initialVolume));

	const isEnabled = $derived(enabled ?? uncontrolledEnabled);

	function setEnabled(next: boolean) {
		if (enabled === undefined) {
			uncontrolledEnabled = next;
		} else {
			enabled = next;
		}
		onEnabledChange?.(next);
	}

	function setVolume(next: number) {
		volume = next;
	}

	const play = createPlayer(
		() => isEnabled,
		() => volume
	);

	setSoundContext({
		readEnabled: () => isEnabled,
		setEnabled,
		readVolume: () => volume,
		setVolume,
		play
	});

	$effect(() => {
		if (!isEnabled) return;
		preloadSounds();

		const unlock = () => {
			const c = getAudioContext();
			if (!c) return;
			void c
				.resume()
				.then(() => {
					if (c.state === 'running') {
						window.removeEventListener('click', unlock, true);
						window.removeEventListener('pointerdown', unlock, true);
						window.removeEventListener('keydown', unlock, true);
					}
				})
				.catch(() => {});
		};
		window.addEventListener('click', unlock, true);
		window.addEventListener('pointerdown', unlock, true);
		window.addEventListener('keydown', unlock, true);
		return () => {
			window.removeEventListener('click', unlock, true);
			window.removeEventListener('pointerdown', unlock, true);
			window.removeEventListener('keydown', unlock, true);
		};
	});

	$effect(() => {
		setActivePlayer(play);
		return () => {
			if (getActivePlayer() === play) setActivePlayer(null);
		};
	});

	$effect(() => {
		if (!isEnabled || !autoCursorSound) return;
		let lastTarget: Element | null = null;

		const handlePointerOver = (e: Event) => {
			if (
				typeof PointerEvent !== 'undefined' &&
				e instanceof PointerEvent &&
				e.pointerType !== 'mouse'
			) {
				return;
			}
			const target = e.target;
			if (!(target instanceof Element)) return;
			const match = target.closest(CURSOR_SELECTOR);
			if (!match || match === lastTarget) return;
			lastTarget = match;
			play('cursor');
		};

		const handleFocusIn = (e: Event) => {
			const target = e.target;
			if (!(target instanceof Element)) return;
			const match = target.closest(CURSOR_SELECTOR);
			if (!match || match === lastTarget) return;
			try {
				if (!match.matches(':focus-visible')) return;
			} catch {
				return;
			}
			lastTarget = match;
			play('cursor');
		};

		const handleLeave = (e: Event) => {
			const target = e.target;
			if (!(target instanceof Element)) return;
			if (lastTarget && target === lastTarget) {
				lastTarget = null;
			}
		};

		document.addEventListener('pointerover', handlePointerOver, true);
		document.addEventListener('focusin', handleFocusIn, true);
		document.addEventListener('pointerout', handleLeave, true);
		return () => {
			document.removeEventListener('pointerover', handlePointerOver, true);
			document.removeEventListener('focusin', handleFocusIn, true);
			document.removeEventListener('pointerout', handleLeave, true);
		};
	});
</script>

{@render children()}
