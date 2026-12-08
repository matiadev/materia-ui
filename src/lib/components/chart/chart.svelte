<script lang="ts" module>
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import type { GaugeVariant } from '../gauge/index.js';

	export type ChartDatum = {
		label: string;
		value: number;
		max?: number;
		variant?: GaugeVariant;
		valueText?: string;
	};

	export type ChartProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
		title?: string | Snippet;
		data: readonly ChartDatum[];
		max?: number;
		height?: number;
	};
</script>

<script lang="ts">
	let { title, data, max, height = 180, class: className, ...rest }: ChartProps = $props();

	const computedMax = $derived(max ?? Math.max(1, ...data.map((d) => d.max ?? d.value)));
	const midTick = $derived(Math.round(computedMax / 2));
	const bars = $derived(
		data.map((item) => {
			const barMax = item.max ?? computedMax;
			const pct = Math.max(0, Math.min(100, (item.value / barMax) * 100));
			return {
				item,
				barMax,
				variant: item.variant ?? 'hp',
				isFull: pct >= 100,
				barHeight: Math.round((pct / 100) * (height - 52))
			};
		})
	);
</script>

<div
	role="img"
	aria-label={typeof title === 'string' ? title : 'Bar chart'}
	class={['mako-window', 'mako-chart', className]}
	{...rest}
>
	{#if title}
		<h3 class="mako-chart-title">
			{#if typeof title === 'string'}{title}{:else}{@render title()}{/if}
		</h3>
	{/if}
	<div class="mako-chart-frame">
		<div class="mako-chart-yaxis" aria-hidden="true">
			<span>{computedMax}</span>
			<span>{midTick}</span>
			<span>0</span>
		</div>

		<div class="mako-chart-plot">
			<div class="mako-chart-area" style:height="{height}px">
				{#each bars as bar (bar.item.label)}
					<div class="mako-chart-col">
						<span class="mako-chart-value">{bar.item.valueText ?? bar.item.value}</span>
						<div
							role="meter"
							aria-label={bar.item.label}
							aria-valuenow={bar.item.value}
							aria-valuemin={0}
							aria-valuemax={bar.barMax}
							class="mako-chart-bar mako-chart-fill--{bar.variant}"
							data-full={bar.isFull ? 'true' : undefined}
							style:height="{bar.barHeight}px"
						></div>
					</div>
				{/each}
			</div>

			<div class="mako-chart-xaxis">
				{#each data as item (item.label)}
					<span class="mako-chart-label">{item.label}</span>
				{/each}
			</div>
		</div>
	</div>
</div>
