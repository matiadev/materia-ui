<script lang="ts" module>
	export type SeparatorProps = {
		orientation?: 'horizontal' | 'vertical';
		class?: string;
		style?: string;
	};
</script>

<script lang="ts">
	import { Separator as UiSeparator } from '@ui-sdk/svelte/separator';

	let { orientation = 'horizontal', class: className, style }: SeparatorProps = $props();
</script>

<UiSeparator {orientation} class={['mako-separator', className]} {style} />
