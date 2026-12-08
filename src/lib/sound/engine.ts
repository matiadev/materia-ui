import { SOUND_MP3_BASE64 } from './sound-data.js';
import type { SoundName } from './sound-data.js';

export type { SoundName };

export type SoundPlayer = (sound: SoundName) => void;

const SOUND_NAMES = Object.keys(SOUND_MP3_BASE64) as SoundName[];

let sharedCtx: AudioContext | null = null;
const bufferCache = new Map<SoundName, AudioBuffer>();
const pendingDecodes = new Map<SoundName, Promise<AudioBuffer | null>>();

export function getAudioContext(): AudioContext | null {
	if (typeof window === 'undefined') return null;
	const Ctor =
		window.AudioContext ??
		(window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
	if (!Ctor) return null;
	if (!sharedCtx) {
		try {
			sharedCtx = new Ctor();
		} catch {
			return null;
		}
	}
	if (sharedCtx.state === 'suspended') {
		void sharedCtx.resume().catch(() => {});
	}
	return sharedCtx;
}

function base64ToArrayBuffer(b64: string): ArrayBuffer {
	const binary = atob(b64);
	const bytes = new Uint8Array(binary.length);
	for (let i = 0; i < binary.length; i++) {
		bytes[i] = binary.charCodeAt(i);
	}
	return bytes.buffer;
}

export function loadBuffer(ctx: AudioContext, name: SoundName): Promise<AudioBuffer | null> {
	const cached = bufferCache.get(name);
	if (cached) return Promise.resolve(cached);

	const inflight = pendingDecodes.get(name);
	if (inflight) return inflight;

	const promise = new Promise<AudioBuffer | null>((resolve) => {
		try {
			const ab = base64ToArrayBuffer(SOUND_MP3_BASE64[name]);
			ctx
				.decodeAudioData(ab)
				.then((decoded) => {
					bufferCache.set(name, decoded);
					pendingDecodes.delete(name);
					resolve(decoded);
				})
				.catch(() => {
					pendingDecodes.delete(name);
					resolve(null);
				});
		} catch {
			pendingDecodes.delete(name);
			resolve(null);
		}
	});
	pendingDecodes.set(name, promise);
	return promise;
}

export function preloadSounds(): void {
	const ctx = getAudioContext();
	if (!ctx) return;
	SOUND_NAMES.forEach((name) => {
		void loadBuffer(ctx, name);
	});
}

export const CURSOR_SELECTOR = [
	'.mako-command-item:not([data-disabled]):not([aria-disabled="true"])',
	'.mako-menu-item:not([data-disabled]):not([aria-disabled="true"])',
	'.mako-select-item:not([data-disabled]):not([aria-disabled="true"])',
	'.mako-combobox-item:not([data-disabled]):not([aria-disabled="true"])',
	'.mako-tabs-tab:not(:disabled)',
	'.mako-menubar-trigger:not(:disabled)',
	'.mako-accordion-trigger:not(:disabled)',
	'.mako-collapsible-trigger:not(:disabled)',
	'.mako-pagination-btn:not(:disabled):not([data-disabled])',
	'.mako-calendar-day:not(:disabled)',
	'.mako-calendar-nav:not(:disabled)',
	'.mako-navmenu-trigger:not(:disabled)',
	'.mako-navmenu-link',
	'.mako-radio:not([data-disabled])',
	'.mako-button:not(:disabled)'
].join(', ');

export function createPlayer(readEnabled: () => boolean, readVolume: () => number): SoundPlayer {
	const lastPlayedAt: Partial<Record<SoundName, number>> = {};
	let lastActionAt = 0;
	let lastConfirmAt = 0;

	return (sound) => {
		if (!readEnabled()) return;
		const now = performance.now();

		if (sound === 'cursor' && now - lastActionAt < 180) return;

		if (sound === 'cancel' && now - lastConfirmAt < 150) return;

		const minGap = sound === 'cursor' ? 45 : 35;
		if (now - (lastPlayedAt[sound] ?? 0) < minGap) return;
		lastPlayedAt[sound] = now;

		if (sound !== 'cursor') {
			lastActionAt = now;
		}
		if (sound === 'confirm' || sound === 'save' || sound === 'toggleOn' || sound === 'toggleOff') {
			lastConfirmAt = now;
		}

		const ctx = getAudioContext();
		if (!ctx) return;

		if (ctx.state !== 'running' && sound === 'cursor') return;

		const playBuffer = (buf: AudioBuffer) => {
			if (ctx.state !== 'running') return;
			try {
				const src = ctx.createBufferSource();
				const gain = ctx.createGain();
				gain.gain.value = Math.max(0, Math.min(1, readVolume()));
				src.buffer = buf;
				src.connect(gain);
				gain.connect(ctx.destination);
				src.start(0);
			} catch {
				return;
			}
		};

		const trigger = () => {
			const cached = bufferCache.get(sound);
			if (cached) {
				playBuffer(cached);
				return;
			}
			void loadBuffer(ctx, sound).then((buf) => {
				if (buf && readEnabled()) playBuffer(buf);
			});
		};

		if (ctx.state === 'suspended') {
			void ctx
				.resume()
				.then(() => {
					if (readEnabled()) trigger();
				})
				.catch(() => {});
		} else {
			trigger();
		}
	};
}

let activePlay: SoundPlayer | null = null;

export function setActivePlayer(play: SoundPlayer | null): void {
	activePlay = play;
}

export function getActivePlayer(): SoundPlayer | null {
	return activePlay;
}

export function playSound(sound: SoundName): void {
	activePlay?.(sound);
}
