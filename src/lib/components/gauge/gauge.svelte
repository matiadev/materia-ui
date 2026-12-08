<script lang="ts">
	import { Meter, MeterIndicator, MeterLabel, MeterTrack } from '@ui-sdk/svelte/meter';
	import type { Snippet } from 'svelte';
	import type { GaugeProps } from './types.js';

	let {
		variant,
		value,
		max = 100,
		min = 0,
		label,
		'aria-label': ariaLabel,
		showValues,
		valueText,
		full,
		class: className,
		style
	}: GaugeProps = $props();

	const isThin = $derived(variant === 'hp' || variant === 'mp');
	const shouldShowValues = $derived(showValues ?? isThin);
	const isFull = $derived(full ?? value >= max);
	const isLowHp = $derived(variant === 'hp' && max > 0 && value / max <= 0.25 && value > 0);
	const isKo = $derived(variant === 'hp' && value <= 0);
	const showValueText = $derived(valueText !== undefined || shouldShowValues);
	const meterLabel = $derived(label ? undefined : (ariaLabel ?? variant.toUpperCase()));
</script>

{#snippet content(text: string | Snippet)}
	{#if typeof text === 'string'}{text}{:else}{@render text()}{/if}
{/snippet}

{#snippet values()}
	<span class={['mako-num', isKo && 'mako-red', isLowHp && 'mako-yellow']}>
		{#if valueText !== undefined}{@render content(valueText)}{:else}{value}/{max}{/if}
	</span>
{/snippet}

{#if isThin}
	<Meter
		{value}
		{min}
		{max}
		aria-label={meterLabel}
		class={['mako-gauge', 'mako-gauge--thin', className]}
		{style}
	>
		{#if label}
			<MeterLabel class="mako-label">{@render content(label)}</MeterLabel>
		{/if}
		<div class="mako-gauge-value-col">
			{#if showValueText}
				{@render values()}
			{/if}
			<MeterTrack class="mako-gauge-track--thin">
				<MeterIndicator
					data-full={isFull ? 'true' : undefined}
					class={`mako-gauge-fill--${variant}`}
				/>
			</MeterTrack>
		</div>
	</Meter>
{:else}
	<Meter {value} {min} {max} aria-label={meterLabel} class={['mako-gauge', className]} {style}>
		{#if label || shouldShowValues || valueText}
			<div class="mako-gauge-header">
				{#if label}
					<MeterLabel>{@render content(label)}</MeterLabel>
				{/if}
				{#if showValueText}
					{@render values()}
				{/if}
			</div>
		{/if}
		<MeterTrack class="mako-gauge-track--boxed">
			<MeterIndicator
				data-full={isFull ? 'true' : undefined}
				class={`mako-gauge-fill--${variant}`}
			/>
		</MeterTrack>
	</Meter>
{/if}
