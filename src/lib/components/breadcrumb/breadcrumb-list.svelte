<script lang="ts" module>
	import type { HTMLOlAttributes } from 'svelte/elements';

	export type BreadcrumbListProps = HTMLOlAttributes;
</script>

<script lang="ts">
	let { class: className, children, ...rest }: BreadcrumbListProps = $props();
</script>

<ol class={['mako-breadcrumb-list', className]} {...rest}>{@render children?.()}</ol>
