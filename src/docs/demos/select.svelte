<script lang="ts">
	import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '#lib';

	let sort = $state<string | null>('field');
</script>

<div style="display: grid; place-items: center; gap: 12px">
	<Select bind:value={sort}>
		<SelectTrigger aria-label="Arrange items by">
			<SelectValue placeholder="Arrange..." />
		</SelectTrigger>
		<SelectContent>
			<SelectItem value="customize">Customize</SelectItem>
			<SelectItem value="field">Field</SelectItem>
			<SelectItem value="battle">Battle</SelectItem>
			<SelectItem value="throw">Throw</SelectItem>
			<SelectItem value="type">Type</SelectItem>
			<SelectItem value="name">Name</SelectItem>
			<SelectItem value="most">Most</SelectItem>
			<SelectItem value="least">Least</SelectItem>
		</SelectContent>
	</Select>
	<div class="docs-state-readout">Selected: {sort}</div>
</div>
