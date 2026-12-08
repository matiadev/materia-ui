<script lang="ts" module>
	import type { ComponentProps, Snippet } from 'svelte';
	import { Button as UiButtonBase } from '@ui-sdk/svelte/button';
	import type { SoundName } from '../../sound/index.js';

	export type ButtonVariant = 'window' | 'ghost' | 'destructive';
	export type ButtonSize = 'sm' | 'md' | 'lg';

	export interface ButtonProps extends Omit<
		ComponentProps<typeof UiButtonBase>,
		'children' | 'onclick' | 'disabled'
	> {
		variant?: ButtonVariant;
		size?: ButtonSize;
		disabled?: boolean;
		sound?: SoundName | false;
		onclick?: (event: MouseEvent) => void;
		children?: Snippet;
	}
</script>

<script lang="ts">
	import { Button as UiButton } from '@ui-sdk/svelte/button';
	import { playSound } from '../../sound/index.js';

	let {
		variant = 'window',
		size = 'md',
		class: className,
		disabled,
		sound,
		onclick,
		children,
		...rest
	}: ButtonProps = $props();
</script>

<UiButton
	class={[
		'mako-button',
		variant === 'ghost' && 'mako-button--ghost',
		variant === 'destructive' && 'mako-button--destructive',
		size !== 'md' && `mako-button--${size}`,
		className
	]}
	{disabled}
	onclick={(event) => {
		if (sound !== false) {
			playSound(sound ?? (variant === 'destructive' ? 'error' : 'confirm'));
		}
		onclick?.(event);
	}}
	{...rest}
>
	{@render children?.()}
</UiButton>
