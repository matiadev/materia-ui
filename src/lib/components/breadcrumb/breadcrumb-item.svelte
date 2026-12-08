<script lang="ts" module>
	import type { HTMLLiAttributes } from 'svelte/elements';

	export type BreadcrumbItemProps = HTMLLiAttributes;
</script>

<script lang="ts">
	let { class: className, children, ...rest }: BreadcrumbItemProps = $props();
</script>

<li class={['mako-breadcrumb-item', className]} {...rest}>{@render children?.()}</li>
