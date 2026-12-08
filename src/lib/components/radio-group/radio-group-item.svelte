<script lang="ts" module>
	import type { Snippet } from 'svelte';

	export type RadioGroupItemProps = {
		value: string;
		disabled?: boolean;
		class?: string;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { Radio, RadioIndicator } from '@ui-sdk/svelte/radio';

	let { value, disabled, class: className, children }: RadioGroupItemProps = $props();
</script>

<label class={['mako-radio-label', className]}>
	<Radio {value} {disabled} class="mako-radio">
		<RadioIndicator class="mako-radio-indicator" />
	</Radio>
	<span>{@render children()}</span>
</label>
