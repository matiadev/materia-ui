<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export type TableHeaderProps = HTMLAttributes<HTMLTableSectionElement>;
</script>

<script lang="ts">
	let { children, ...rest }: TableHeaderProps = $props();
</script>

<thead {...rest}>{@render children?.()}</thead>
