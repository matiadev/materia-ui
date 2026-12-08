<script lang="ts" module>
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	export type BreadcrumbLinkProps = HTMLAnchorAttributes;
</script>

<script lang="ts">
	let { class: className, children, ...rest }: BreadcrumbLinkProps = $props();
</script>

<a class={['mako-breadcrumb-link', className]} {...rest}>{@render children?.()}</a>
