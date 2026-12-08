<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export type BreadcrumbProps = HTMLAttributes<HTMLElement>;
</script>

<script lang="ts">
	let { class: className, children, ...rest }: BreadcrumbProps = $props();
</script>

<nav aria-label="Breadcrumb" class={['mako-breadcrumb', className]} {...rest}>
	{@render children?.()}
</nav>
