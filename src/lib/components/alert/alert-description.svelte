<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export type AlertDescriptionProps = HTMLAttributes<HTMLParagraphElement>;
</script>

<script lang="ts">
	let { class: className, children, ...rest }: AlertDescriptionProps = $props();
</script>

<p class={['mako-alert-description', className]} {...rest}>{@render children?.()}</p>
