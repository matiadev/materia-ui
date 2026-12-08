<script lang="ts">
	import { Button } from '#lib';
	import { tokenizeLine } from './tokenize.js';

	interface Props {
		code: string;
		filename?: string;
		showLineNumbers?: boolean;
		onCopy?: () => void;
	}

	let { code, filename = 'example.svelte', showLineNumbers = true, onCopy }: Props = $props();

	const blank = ' ';
	const lines = $derived(code.trimEnd().split('\n'));
</script>

<div class="docs-code-card">
	<div class="docs-code-topbar">
		<span class="docs-code-filename">{filename}</span>
		{#if onCopy}
			<Button sound={false} onclick={onCopy}>Copy</Button>
		{/if}
	</div>
	<pre class="docs-code"><code
			>{#each lines as line, i (i)}<div class="docs-code-line">{#if showLineNumbers}<span
							class="docs-code-ln"
							aria-hidden="true">{i + 1}</span
						>{/if}<span class="docs-code-content"
						>{#if line.length === 0}{blank}{:else}{#each tokenizeLine(line) as tok, j (j)}<span
									class="docs-tok-{tok.kind}">{tok.text}</span
								>{/each}{/if}</span
					></div>{/each}</code
		></pre>
</div>
