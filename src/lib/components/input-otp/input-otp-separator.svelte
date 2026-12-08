<script lang="ts">
	import { OTPInputSeparator as UiOTPInputSeparator } from '@ui-sdk/svelte/otp-input';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		children?: Snippet;
		class?: ClassValue;
	}

	let { children, class: className }: Props = $props();
</script>

<UiOTPInputSeparator class={['mako-otp-sep', className]}>
	{#if children}
		{@render children()}
	{:else}
		-
	{/if}
</UiOTPInputSeparator>
