<script lang="ts">
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import { playSound } from '../../sound/index.js';
	import { getNavContext } from './navigation-menu-context.js';

	type Props = HTMLAnchorAttributes;

	let { class: className, onclick, children, ...rest }: Props = $props();

	const nav = getNavContext();
</script>

<a
	class={['mako-navmenu-link', className]}
	onclick={(e) => {
		playSound('confirm');
		onclick?.(e);
		nav.setOpenId(null);
	}}
	{...rest}
>
	{@render children?.()}
</a>
