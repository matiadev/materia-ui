<script lang="ts" module>
	import type { WindowProps } from './types.js';

	export type BannerProps = WindowProps;
</script>

<script lang="ts">
	import Window from './window.svelte';

	let { class: className, ...rest }: BannerProps = $props();
</script>

<Window role="status" aria-live="polite" class={['mako-banner', className]} {...rest} />
