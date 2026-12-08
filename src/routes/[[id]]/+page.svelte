<script lang="ts">
	import { SoundProvider } from '#lib';
	import DocsShell from '../../docs/docs-shell.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<SoundProvider defaultEnabled>
	<DocsShell activeId={data.id} />
</SoundProvider>
