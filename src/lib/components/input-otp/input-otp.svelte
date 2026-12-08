<script lang="ts" module>
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export interface InputOTPProps {
		maxLength?: number;
		value?: string;
		defaultValue?: string;
		pattern?: 'digits' | 'alphanumeric' | RegExp;
		onValueChange?: (value: string) => void;
		onComplete?: (value: string) => void;
		disabled?: boolean;
		'aria-label'?: string;
		class?: ClassValue;
		children: Snippet;
	}
</script>

<script lang="ts">
	import { OTPInput as UiOTPInput } from '@ui-sdk/svelte/otp-input';
	import { playSound } from '../../sound/index.js';

	let {
		maxLength = 6,
		value,
		defaultValue,
		pattern,
		onValueChange,
		onComplete,
		disabled,
		'aria-label': ariaLabel,
		class: className,
		children
	}: InputOTPProps = $props();
</script>

<UiOTPInput
	{maxLength}
	{value}
	defaultValue={value === undefined ? defaultValue : undefined}
	{pattern}
	onValueChange={(next) => {
		playSound(next.length === maxLength ? 'save' : 'cursor');
		onValueChange?.(next);
		if (next.length === maxLength) onComplete?.(next);
	}}
	{disabled}
	aria-label={ariaLabel}
	class={['mako-otp', className]}
>
	{@render children()}
</UiOTPInput>
