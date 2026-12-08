<script lang="ts" module>
	import type { HTMLAttributes } from 'svelte/elements';

	export type StatRow = {
		label: string;
		value: string | number;
		delta?: number;
	};

	export type StatTableProps = HTMLAttributes<HTMLDListElement> & {
		rows: readonly StatRow[];
	};
</script>

<script lang="ts">
	let { rows, class: className, style, ...rest }: StatTableProps = $props();
</script>

<dl
	class={className}
	style="margin: 0; display: grid; gap: 4px;{style ? ` ${style}` : ''}"
	{...rest}
>
	{#each rows as row (row.label)}
		<div class="mako-stat-row">
			<dt class="mako-label--regular">{row.label}</dt>
			<dd style:margin="0" style:display="inline-flex" style:gap="8px" class="mako-num">
				<span>{row.value}</span>
				{#if row.delta !== undefined && row.delta !== 0}
					<span class={row.delta > 0 ? 'mako-yellow' : 'mako-red'}>
						{row.delta > 0 ? `+${row.delta}` : row.delta}
					</span>
				{/if}
			</dd>
		</div>
	{/each}
</dl>
