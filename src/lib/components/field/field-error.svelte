<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export type FieldErrorProps = HTMLAttributes<HTMLParagraphElement>;
</script>

<script lang="ts">
	let { class: className, children, ...rest }: FieldErrorProps = $props();
</script>

<p role="alert" class={['mako-field-error', className]} {...rest}>{@render children?.()}</p>
