<script lang="ts" module>
	import type { WindowProps } from '../window/index.js';

	export type CounterProps = Omit<WindowProps, 'children'> & {
		items: ReadonlyArray<{ label: string; value: string | number }>;
	};
</script>

<script lang="ts">
	import { Window } from '../window/index.js';

	let { items, ...rest }: CounterProps = $props();
</script>

<Window compact {...rest}>
	<div style:display="grid" style:gap="4px">
		{#each items as item (item.label)}
			<div class="mako-stat-row">
				<span>{item.label}</span>
				<span class="mako-num">{item.value}</span>
			</div>
		{/each}
	</div>
</Window>
