<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export type AlertTitleProps = HTMLAttributes<HTMLHeadingElement>;
</script>

<script lang="ts">
	let { class: className, children, ...rest }: AlertTitleProps = $props();
</script>

<h5 class={['mako-alert-title', className]} {...rest}>{@render children?.()}</h5>
