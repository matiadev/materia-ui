import type { ComponentProps, Snippet } from 'svelte';
import type { Label } from '@ui-sdk/svelte/label';

export interface LabelProps extends Omit<ComponentProps<typeof Label>, 'children'> {
	children?: Snippet;
}
