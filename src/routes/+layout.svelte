<script lang="ts">
	import '#lib/styles/index.css';
	import '../docs/docs.css';
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<svelte:head>
	<title>materia-ui · Final Fantasy VII UI Library for Svelte</title>
	<meta
		name="description"
		content="A Svelte port of materia-ui, a 1997 PlayStation Final Fantasy VII UI component library with 45 components, 6 classic window themes, and bundled Web Audio menu SFX."
	/>
</svelte:head>

{@render children()}
