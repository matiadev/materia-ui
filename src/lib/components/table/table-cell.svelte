<script lang="ts" module>
	import type { HTMLTdAttributes } from 'svelte/elements';

	export type TableCellProps = HTMLTdAttributes & {
		numeric?: boolean;
	};
</script>

<script lang="ts">
	let { numeric, class: className, children, ...rest }: TableCellProps = $props();
</script>

<td class={[numeric && 'mako-table-num', className]} {...rest}>{@render children?.()}</td>
