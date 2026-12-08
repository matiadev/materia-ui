import type { HTMLAttributes } from 'svelte/elements';

export type WindowCorners = readonly [tl: string, tr: string, bl: string, br: string];

export interface WindowProps extends HTMLAttributes<HTMLDivElement> {
	corners?: WindowCorners;
	compact?: boolean;
	flush?: boolean;
	badge?: boolean;
}
