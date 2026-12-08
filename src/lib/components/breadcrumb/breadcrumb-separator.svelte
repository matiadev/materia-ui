<script lang="ts" module>
	import type { HTMLLiAttributes } from 'svelte/elements';

	export type BreadcrumbSeparatorProps = HTMLLiAttributes;
</script>

<script lang="ts">
	let { children, class: className, ...rest }: BreadcrumbSeparatorProps = $props();
</script>

<li role="presentation" aria-hidden="true" class={['mako-breadcrumb-sep', className]} {...rest}>
	{#if children}{@render children()}{:else}›{/if}
</li>
