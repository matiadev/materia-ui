<script lang="ts" module>
	import type { Snippet } from 'svelte';

	export type SliderProps = {
		value?: number;
		defaultValue?: number;
		min?: number;
		max?: number;
		step?: number;
		disabled?: boolean;
		'aria-label': string;
		minLabel?: string | Snippet;
		maxLabel?: string | Snippet;
		onValueChange?: (value: number) => void;
		class?: string;
	};
</script>

<script lang="ts">
	import {
		Slider as UiSlider,
		SliderControl as UiSliderControl,
		SliderIndicator as UiSliderIndicator,
		SliderThumb as UiSliderThumb,
		SliderTrack as UiSliderTrack
	} from '@ui-sdk/svelte/slider';
	import { playSound } from '../../sound/index.js';

	let {
		value = $bindable(),
		defaultValue = 50,
		min = 0,
		max = 100,
		step = 1,
		disabled,
		'aria-label': ariaLabel,
		minLabel,
		maxLabel,
		onValueChange,
		class: className
	}: SliderProps = $props();

	function toNumber(next: number | number[] | undefined) {
		return Array.isArray(next) ? next[0] : next;
	}
</script>

{#snippet endpoint(label: string | Snippet)}
	<span>
		{#if typeof label === 'string'}{label}{:else}{@render label()}{/if}
	</span>
{/snippet}

<UiSlider
	bind:value={() => value, (next) => (value = toNumber(next))}
	defaultValue={value === undefined ? defaultValue : undefined}
	{min}
	{max}
	{step}
	{disabled}
	onValueChange={(next) => {
		const num = toNumber(next);
		if (typeof num === 'number') {
			playSound('cursor');
			onValueChange?.(num);
		}
	}}
	class={['mako-slider', className]}
>
	{#if minLabel}
		{@render endpoint(minLabel)}
	{/if}
	<UiSliderControl class="mako-slider-control">
		<UiSliderTrack class="mako-slider-track">
			<UiSliderIndicator class="mako-slider-indicator" />
			<UiSliderThumb aria-label={ariaLabel} class="mako-slider-thumb" />
		</UiSliderTrack>
	</UiSliderControl>
	{#if maxLabel}
		{@render endpoint(maxLabel)}
	{/if}
</UiSlider>
