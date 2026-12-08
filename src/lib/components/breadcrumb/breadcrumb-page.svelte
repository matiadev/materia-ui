<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export type BreadcrumbPageProps = HTMLAttributes<HTMLSpanElement>;
</script>

<script lang="ts">
	let { class: className, children, ...rest }: BreadcrumbPageProps = $props();
</script>

<span
	role="link"
	aria-disabled="true"
	aria-current="page"
	class={['mako-breadcrumb-page', className]}
	{...rest}
>
	{@render children?.()}
</span>
