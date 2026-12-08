<script lang="ts" module>
	import type { HTMLThAttributes } from 'svelte/elements';

	export type TableHeadProps = HTMLThAttributes & {
		numeric?: boolean;
	};
</script>

<script lang="ts">
	let { numeric, class: className, children, ...rest }: TableHeadProps = $props();
</script>

<th class={[numeric && 'mako-table-num', className]} {...rest}>{@render children?.()}</th>
