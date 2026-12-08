<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export type CardDescriptionProps = HTMLAttributes<HTMLParagraphElement>;
</script>

<script lang="ts">
	let { class: className, children, ...rest }: CardDescriptionProps = $props();
</script>

<p class={['mako-card-description', className]} {...rest}>{@render children?.()}</p>
