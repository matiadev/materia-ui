<script lang="ts">
	import {
		Dialog,
		DialogClose,
		DialogContent,
		DialogDescription,
		DialogTitle,
		DialogTrigger
	} from '#lib';

	type Props = { onOpenChange?: (open: boolean) => void };

	let { onOpenChange }: Props = $props();
</script>

<Dialog {onOpenChange}>
	<DialogTrigger>Open Save</DialogTrigger>
	<DialogContent>
		<DialogTitle>Save Game</DialogTitle>
		<DialogDescription>Overwrite slot 1?</DialogDescription>
		<DialogClose>Cancel</DialogClose>
	</DialogContent>
</Dialog>
