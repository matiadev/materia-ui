<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export type InputGroupAddonProps = HTMLAttributes<HTMLSpanElement>;
</script>

<script lang="ts">
	let { class: className, children, ...rest }: InputGroupAddonProps = $props();
</script>

<span class={['mako-input-addon', className]} {...rest}>{@render children?.()}</span>
