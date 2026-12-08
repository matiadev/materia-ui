import type { Snippet } from 'svelte';

export type GaugeVariant = 'hp' | 'mp' | 'exp' | 'limit' | 'atb';

export type GaugeProps = {
	variant: GaugeVariant;
	value: number;
	max?: number;
	min?: number;
	label?: string | Snippet;
	'aria-label'?: string;
	showValues?: boolean;
	valueText?: string | Snippet;
	full?: boolean;
	class?: string;
	style?: string;
};
