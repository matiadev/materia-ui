import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SoundName } from './sound-data.js';

type Engine = typeof import('./engine.js');

const start = vi.fn();
const constructed = vi.fn();

class FakeAudioContext {
	state = 'running';
	destination = {};
	constructor() {
		constructed();
	}
	resume() {
		return Promise.resolve();
	}
	decodeAudioData() {
		return Promise.resolve({});
	}
	createBufferSource() {
		return { buffer: null, connect: vi.fn(), start };
	}
	createGain() {
		return { gain: { value: 0 }, connect: vi.fn() };
	}
}

const ALL: SoundName[] = [
	'cursor',
	'confirm',
	'cancel',
	'modalOpen',
	'toggleOn',
	'toggleOff',
	'toast',
	'error',
	'save'
];

let now = 1000;
let engine: Engine;

async function loadEngine(): Promise<Engine> {
	vi.resetModules();
	const mod = await import('./engine.js');
	const ctx = mod.getAudioContext();
	if (!ctx) throw new Error('expected a fake audio context');
	await Promise.all(ALL.map((name) => mod.loadBuffer(ctx, name)));
	return mod;
}

function at(time: number, play: (sound: SoundName) => void, sound: SoundName): boolean {
	now = time;
	const before = start.mock.calls.length;
	play(sound);
	return start.mock.calls.length > before;
}

beforeEach(async () => {
	now = 1000;
	start.mockClear();
	constructed.mockClear();
	vi.stubGlobal('window', { AudioContext: FakeAudioContext });
	vi.spyOn(performance, 'now').mockImplementation(() => now);
	engine = await loadEngine();
});

afterEach(() => {
	vi.unstubAllGlobals();
	vi.restoreAllMocks();
});

describe('createPlayer', () => {
	it('plays a sound when enabled', () => {
		const play = engine.createPlayer(
			() => true,
			() => 0.5
		);
		expect(at(1000, play, 'confirm')).toBe(true);
	});

	it('suppresses cursor within 180ms of an action sound', () => {
		const play = engine.createPlayer(
			() => true,
			() => 0.5
		);
		expect(at(1000, play, 'confirm')).toBe(true);
		expect(at(1179, play, 'cursor')).toBe(false);
		expect(at(1180, play, 'cursor')).toBe(true);
	});

	it.each(['error', 'modalOpen', 'toast'] as const)(
		'treats %s as an action that suppresses cursor',
		(sound) => {
			const play = engine.createPlayer(
				() => true,
				() => 0.5
			);
			expect(at(1000, play, sound)).toBe(true);
			expect(at(1100, play, 'cursor')).toBe(false);
		}
	);

	it.each(['confirm', 'save', 'toggleOn', 'toggleOff'] as const)(
		'suppresses cancel within 150ms of %s',
		(sound) => {
			const play = engine.createPlayer(
				() => true,
				() => 0.5
			);
			expect(at(1000, play, sound)).toBe(true);
			expect(at(1149, play, 'cancel')).toBe(false);
			expect(at(1150, play, 'cancel')).toBe(true);
		}
	);

	it('does not suppress cancel after non-confirm sounds', () => {
		const play = engine.createPlayer(
			() => true,
			() => 0.5
		);
		expect(at(1000, play, 'error')).toBe(true);
		expect(at(1010, play, 'cancel')).toBe(true);
	});

	it('enforces a 45ms minimum gap for cursor', () => {
		const play = engine.createPlayer(
			() => true,
			() => 0.5
		);
		expect(at(1000, play, 'cursor')).toBe(true);
		expect(at(1044, play, 'cursor')).toBe(false);
		expect(at(1045, play, 'cursor')).toBe(true);
	});

	it('enforces a 35ms minimum gap for other sounds', () => {
		const play = engine.createPlayer(
			() => true,
			() => 0.5
		);
		expect(at(1000, play, 'error')).toBe(true);
		expect(at(1034, play, 'error')).toBe(false);
		expect(at(1035, play, 'error')).toBe(true);
	});

	it('tracks the minimum gap per sound', () => {
		const play = engine.createPlayer(
			() => true,
			() => 0.5
		);
		expect(at(1000, play, 'error')).toBe(true);
		expect(at(1001, play, 'toast')).toBe(true);
	});

	it('plays nothing and never creates an audio context when disabled', async () => {
		vi.resetModules();
		constructed.mockClear();
		const fresh = await import('./engine.js');
		const play = fresh.createPlayer(
			() => false,
			() => 0.5
		);
		for (const sound of ALL) {
			expect(at(5000, play, sound)).toBe(false);
		}
		expect(constructed).not.toHaveBeenCalled();
	});
});

describe('playSound', () => {
	it('is a no-op without an active player', () => {
		engine.setActivePlayer(null);
		expect(engine.getActivePlayer()).toBeNull();
		expect(() => engine.playSound('confirm')).not.toThrow();
		expect(start).not.toHaveBeenCalled();
	});

	it('delegates to the active player', () => {
		const player = vi.fn();
		engine.setActivePlayer(player);
		engine.playSound('save');
		expect(player).toHaveBeenCalledWith('save');
		engine.setActivePlayer(null);
		engine.playSound('save');
		expect(player).toHaveBeenCalledTimes(1);
	});
});
