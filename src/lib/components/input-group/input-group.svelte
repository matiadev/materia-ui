<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export type InputGroupProps = HTMLAttributes<HTMLDivElement>;
</script>

<script lang="ts">
	let { class: className, children, ...rest }: InputGroupProps = $props();
</script>

<div class={['mako-input-group', className]} {...rest}>{@render children?.()}</div>
