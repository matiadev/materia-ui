<script module lang="ts">
	import type { Snippet } from 'svelte';

	export type SelectValueProps = {
		placeholder?: string;
		children?: Snippet;
	};
</script>

<script lang="ts">
	import { SelectValue as UiSelectValue } from '@ui-sdk/svelte/select';

	let { placeholder, children }: SelectValueProps = $props();
</script>

<UiSelectValue {placeholder} {children} />
