<script lang="ts" module>
	import type { Snippet } from 'svelte';

	export type ProgressVariant = 'exp' | 'limit' | 'atb' | 'hp' | 'mp';

	export type ProgressProps = {
		value: number;
		max?: number;
		variant?: ProgressVariant;
		label?: string | Snippet;
		'aria-label'?: string;
		class?: string;
		style?: string;
	};
</script>

<script lang="ts">
	import {
		Progress as UiProgress,
		ProgressIndicator as UiProgressIndicator,
		ProgressLabel as UiProgressLabel,
		ProgressTrack as UiProgressTrack
	} from '@ui-sdk/svelte/progress';

	let {
		value,
		max = 100,
		variant = 'exp',
		label,
		'aria-label': ariaLabel,
		class: className,
		style
	}: ProgressProps = $props();

	const isThin = $derived(variant === 'hp' || variant === 'mp');
	const isFull = $derived(value >= max);
</script>

<UiProgress
	{value}
	{max}
	aria-label={label ? undefined : (ariaLabel ?? 'Progress')}
	class={['mako-gauge', className]}
	{style}
>
	{#if label}
		<UiProgressLabel>
			{#if typeof label === 'string'}{label}{:else}{@render label()}{/if}
		</UiProgressLabel>
	{/if}
	<UiProgressTrack class={isThin ? 'mako-gauge-track--thin' : 'mako-gauge-track--boxed'}>
		<UiProgressIndicator
			data-full={isFull ? 'true' : undefined}
			class={`mako-gauge-fill--${variant}`}
		/>
	</UiProgressTrack>
</UiProgress>
