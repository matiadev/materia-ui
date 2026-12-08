<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type AvatarFallbackProps = {
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { AvatarFallback as UiAvatarFallback } from '@ui-sdk/svelte/avatar';

	let { class: className, children }: AvatarFallbackProps = $props();
</script>

<UiAvatarFallback class={['mako-avatar-fallback', className]}>
	{@render children()}
</UiAvatarFallback>
