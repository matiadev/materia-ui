import { createContext } from 'svelte';
import type { SoundName } from './sound-data.js';

export interface SoundContextValue {
	enabled: boolean;
	setEnabled: (enabled: boolean) => void;
	volume: number;
	setVolume: (volume: number) => void;
	play: (sound: SoundName) => void;
}

export interface SoundContextSource {
	readEnabled: () => boolean;
	setEnabled: (enabled: boolean) => void;
	readVolume: () => number;
	setVolume: (volume: number) => void;
	play: (sound: SoundName) => void;
}

export const [getSoundContext, setSoundContext, hasSoundContext] =
	createContext<SoundContextSource>();

export const NOOP_SOUND: SoundContextValue = {
	enabled: false,
	setEnabled: () => {},
	volume: 0.38,
	setVolume: () => {},
	play: () => {}
};

export function getSound(): SoundContextValue {
	if (!hasSoundContext()) return NOOP_SOUND;
	const source = getSoundContext();
	return {
		get enabled() {
			return source.readEnabled();
		},
		set enabled(next: boolean) {
			source.setEnabled(next);
		},
		get volume() {
			return source.readVolume();
		},
		set volume(next: number) {
			source.setVolume(next);
		},
		setEnabled: source.setEnabled,
		setVolume: source.setVolume,
		play: source.play
	};
}

export const useSound = getSound;
