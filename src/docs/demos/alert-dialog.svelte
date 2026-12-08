<script lang="ts">
	import {
		AlertDialog,
		AlertDialogAction,
		AlertDialogCancel,
		AlertDialogContent,
		AlertDialogDescription,
		AlertDialogTitle,
		AlertDialogTrigger
	} from '#lib';

	let result = $state('Waiting for action...');
</script>

<div style="display: grid; place-items: center; gap: 12px">
	<AlertDialog>
		<AlertDialogTrigger>Overwrite FILE 01</AlertDialogTrigger>
		<AlertDialogContent>
			<AlertDialogTitle>Overwrite save file?</AlertDialogTitle>
			<AlertDialogDescription>
				FILE 01 (Rocket Launch Pad Area, 30:30) will be replaced.
			</AlertDialogDescription>
			<div style="display: flex; gap: 18px">
				<AlertDialogAction onclick={() => (result = 'Saved to FILE 01.')}>Yes</AlertDialogAction>
				<AlertDialogCancel onclick={() => (result = 'Cancelled.')}>No</AlertDialogCancel>
			</div>
		</AlertDialogContent>
	</AlertDialog>
	<div class="docs-state-readout">Status: {result}</div>
</div>
