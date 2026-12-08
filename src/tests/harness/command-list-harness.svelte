<script lang="ts">
	import { CommandItem, CommandList } from '#lib';

	type Props = { onValueChange?: (value: string | null) => void };

	let { onValueChange }: Props = $props();
</script>

<CommandList aria-label="Main Menu" {onValueChange}>
	<CommandItem value="item">Item</CommandItem>
	<CommandItem value="magic">Magic</CommandItem>
	<CommandItem value="save" disabled>Save</CommandItem>
</CommandList>
