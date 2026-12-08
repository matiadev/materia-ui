<script lang="ts" module>
	import type { Snippet } from 'svelte';

	export type ToggleProps = {
		value?: string;
		pressed?: boolean;
		defaultPressed?: boolean;
		disabled?: boolean;
		onPressedChange?: (pressed: boolean) => void;
		'aria-label'?: string;
		class?: string;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { Toggle as UiToggle } from '@ui-sdk/svelte/toggle';
	import { playSound } from '../../sound/index.js';

	let {
		value,
		pressed = $bindable(),
		defaultPressed,
		disabled,
		onPressedChange,
		'aria-label': ariaLabel,
		class: className,
		children
	}: ToggleProps = $props();
</script>

<UiToggle
	{value}
	bind:pressed
	defaultPressed={pressed === undefined ? defaultPressed : undefined}
	{disabled}
	aria-label={ariaLabel}
	onPressedChange={(next) => {
		playSound(next ? 'toggleOn' : 'toggleOff');
		onPressedChange?.(next);
	}}
	class={['mako-toggle', className]}
>
	{@render children()}
</UiToggle>
