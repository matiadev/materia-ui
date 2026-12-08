<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export type TableBodyProps = HTMLAttributes<HTMLTableSectionElement>;
</script>

<script lang="ts">
	let { children, ...rest }: TableBodyProps = $props();
</script>

<tbody {...rest}>{@render children?.()}</tbody>
