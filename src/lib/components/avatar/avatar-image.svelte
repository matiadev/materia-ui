<script module lang="ts">
	import type { HTMLImgAttributes } from 'svelte/elements';

	export type AvatarImageProps = HTMLImgAttributes;
</script>

<script lang="ts">
	import { AvatarImage as UiAvatarImage } from '@ui-sdk/svelte/avatar';

	let { class: className, ...rest }: AvatarImageProps = $props();
</script>

<UiAvatarImage {...rest} class={['mako-avatar-image', className]} />
