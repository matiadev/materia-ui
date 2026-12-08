<script lang="ts">
	import { OTPInputGroup as UiOTPInputGroup } from '@ui-sdk/svelte/otp-input';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		class?: ClassValue;
		children: Snippet;
	}

	let { class: className, children }: Props = $props();
</script>

<UiOTPInputGroup class={['mako-otp-group', className]}>
	{@render children()}
</UiOTPInputGroup>
