<script lang="ts">
	import '#lib/styles/index.css';
	import '../docs/docs.css';
	import pressStart from '#lib/styles/fonts/press-start-2p-400.woff2?url';
	import reactor7 from '#lib/styles/fonts/Reactor7.woff?url';
	import silkscreen from '#lib/styles/fonts/silkscreen-700.woff2?url';
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();

	const fonts = [
		{ href: reactor7, type: 'font/woff' },
		{ href: silkscreen, type: 'font/woff2' },
		{ href: pressStart, type: 'font/woff2' }
	];
</script>

<svelte:head>
	<title>materia-ui · Final Fantasy VII UI Library for Svelte</title>
	<meta
		name="description"
		content="A Svelte port of materia-ui, a 1997 PlayStation Final Fantasy VII UI component library with 45 components, 6 classic window themes, and bundled Web Audio menu SFX."
	/>
	{#each fonts as font (font.href)}
		<link rel="preload" as="font" type={font.type} href={font.href} crossorigin="anonymous" />
	{/each}
</svelte:head>

{@render children()}
