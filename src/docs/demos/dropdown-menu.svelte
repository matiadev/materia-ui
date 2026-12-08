<script lang="ts">
	import {
		DropdownMenu,
		DropdownMenuContent,
		DropdownMenuItem,
		DropdownMenuLabel,
		DropdownMenuSeparator,
		DropdownMenuTrigger
	} from '#lib';

	let last = $state('None');
</script>

<div style="display: grid; place-items: center; gap: 12px">
	<DropdownMenu onAction={(value: string) => (last = value)}>
		<DropdownMenuTrigger>Arrange</DropdownMenuTrigger>
		<DropdownMenuContent>
			<DropdownMenuLabel>Sort By</DropdownMenuLabel>
			<DropdownMenuItem value="Field">Field</DropdownMenuItem>
			<DropdownMenuItem value="Battle">Battle</DropdownMenuItem>
			<DropdownMenuItem value="Type">Type</DropdownMenuItem>
			<DropdownMenuSeparator />
			<DropdownMenuItem value="Most">Most</DropdownMenuItem>
			<DropdownMenuItem value="Least" disabled>Least</DropdownMenuItem>
		</DropdownMenuContent>
	</DropdownMenu>
	<div class="docs-state-readout">Last action: {last}</div>
</div>
