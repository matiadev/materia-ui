<script lang="ts">
	import {
		Button,
		Dialog,
		DialogClose,
		DialogContent,
		DialogDescription,
		DialogTitle,
		Slider,
		Window,
		useSound
	} from '#lib';
	import { CORNER_LABELS, cornersToCss, rgbToHex } from './theme.js';
	import type { CornerColors, CornerKey, RgbColor } from './theme.js';

	interface Props {
		open: boolean;
		corners: CornerColors;
		onChangeCorners: (next: CornerColors) => void;
		onReset: () => void;
		onCopyCss: (css: string) => void;
	}

	let { open = $bindable(), corners, onChangeCorners, onReset, onCopyCss }: Props = $props();

	const CORNER_KEYS: readonly CornerKey[] = ['tl', 'tr', 'bl', 'br'];
	const CHANNELS: readonly { key: keyof RgbColor; label: string; name: string; color: string }[] = [
		{ key: 'r', label: 'R', name: 'Red', color: '#ff5c6c' },
		{ key: 'g', label: 'G', name: 'Green', color: '#5ce46c' },
		{ key: 'b', label: 'B', name: 'Blue', color: '#60a0ff' }
	];

	let activeCorner = $state<CornerKey>('tl');
	const sound = useSound();
	const current = $derived(corners[activeCorner]);

	function updateChannel(channel: keyof RgbColor, val: number) {
		onChangeCorners({
			...corners,
			[activeCorner]: {
				...current,
				[channel]: val
			}
		});
	}
</script>

<Dialog bind:open>
	<DialogContent style="width: min(500px, 92vw)">
		<DialogTitle>Window Color</DialogTitle>
		<DialogDescription class="mako-muted">
			Select a corner of the window, then adjust its R / G / B values.
		</DialogDescription>

		<div class="docs-color-editor">
			<div class="docs-color-preview-wrap">
				<Window
					class="docs-color-preview"
					corners={[
						rgbToHex(corners.tl),
						rgbToHex(corners.tr),
						rgbToHex(corners.bl),
						rgbToHex(corners.br)
					]}
				>
					{#each CORNER_KEYS as key (key)}
						{@const isActive = activeCorner === key}
						<button
							type="button"
							class="docs-corner-btn docs-corner-btn--{key}"
							data-active={isActive ? 'true' : undefined}
							aria-pressed={isActive}
							aria-label="Edit {CORNER_LABELS[key]} corner"
							onclick={() => {
								sound.play('cursor');
								activeCorner = key;
							}}
						>
							<span class="docs-corner-dot" style:background={rgbToHex(corners[key])}></span>
						</button>
					{/each}
					<span class="docs-color-preview-label">{CORNER_LABELS[activeCorner]}</span>
				</Window>
			</div>

			<div class="docs-rgb-sliders">
				{#each CHANNELS as channel (channel.key)}
					<div class="docs-rgb-row">
						<span class="docs-rgb-label" style:color={channel.color}>{channel.label}</span>
						<Slider
							aria-label="{CORNER_LABELS[activeCorner]} {channel.name}"
							min={0}
							max={255}
							value={current[channel.key]}
							onValueChange={(v: number) => updateChannel(channel.key, v)}
						/>
						<span class="mako-num docs-rgb-val">{current[channel.key]}</span>
					</div>
				{/each}
			</div>

			<div class="docs-color-actions">
				<Button onclick={onReset}>Reset</Button>
				<Button sound={false} onclick={() => onCopyCss(cornersToCss(corners))}>Copy CSS</Button>
				<DialogClose>Done</DialogClose>
			</div>
		</div>
	</DialogContent>
</Dialog>
