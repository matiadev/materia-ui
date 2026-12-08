<script lang="ts" module>
	import type { HTMLTableAttributes } from 'svelte/elements';

	export type TableProps = HTMLTableAttributes;
</script>

<script lang="ts">
	let { class: className, children, ...rest }: TableProps = $props();
</script>

<table class={['mako-table', className]} {...rest}>{@render children?.()}</table>
