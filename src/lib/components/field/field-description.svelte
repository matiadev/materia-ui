<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export type FieldDescriptionProps = HTMLAttributes<HTMLParagraphElement>;
</script>

<script lang="ts">
	let { class: className, children, ...rest }: FieldDescriptionProps = $props();
</script>

<p class={['mako-field-desc', className]} {...rest}>{@render children?.()}</p>
