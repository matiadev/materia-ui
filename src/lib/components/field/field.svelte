<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export type FieldProps = HTMLAttributes<HTMLDivElement>;
</script>

<script lang="ts">
	let { class: className, children, ...rest }: FieldProps = $props();
</script>

<div class={['mako-field', className]} {...rest}>{@render children?.()}</div>
