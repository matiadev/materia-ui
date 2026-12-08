<script lang="ts">
	import { OTPInputSlot as UiOTPInputSlot } from '@ui-sdk/svelte/otp-input';
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		index: number;
		class?: ClassValue;
	}

	let { index, class: className }: Props = $props();
</script>

<UiOTPInputSlot {index} class={['mako-otp-slot', className]} />
