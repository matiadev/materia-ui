<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export type TableRowProps = HTMLAttributes<HTMLTableRowElement>;
</script>

<script lang="ts">
	let { children, ...rest }: TableRowProps = $props();
</script>

<tr {...rest}>{@render children?.()}</tr>
