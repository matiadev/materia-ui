<script lang="ts">
	import {
		DropdownMenu,
		DropdownMenuContent,
		DropdownMenuItem,
		DropdownMenuLabel,
		DropdownMenuTrigger
	} from '#lib';

	type Props = { onAction?: (value: string) => void };

	let { onAction }: Props = $props();
</script>

<DropdownMenu {onAction}>
	<DropdownMenuTrigger>Arrange</DropdownMenuTrigger>
	<DropdownMenuContent>
		<DropdownMenuLabel>Sort By</DropdownMenuLabel>
		<DropdownMenuItem value="Field">Field</DropdownMenuItem>
	</DropdownMenuContent>
</DropdownMenu>
