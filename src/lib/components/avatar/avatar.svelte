<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type AvatarSize = 'sm' | 'md' | 'lg';

	export type AvatarProps = {
		size?: AvatarSize;
		class?: ClassValue;
		children: Snippet;
	};
</script>

<script lang="ts">
	import { Avatar as UiAvatar } from '@ui-sdk/svelte/avatar';

	let { size = 'md', class: className, children }: AvatarProps = $props();
</script>

<UiAvatar class={['mako-avatar', size !== 'md' && `mako-avatar--${size}`, className]}>
	{@render children()}
</UiAvatar>
