<script lang="ts">
	import { onDestroy } from 'svelte';
	import { Button, Toaster, createToaster } from '#lib';

	const toaster = createToaster();

	onDestroy(() => toaster.dismiss());
</script>

<div style="display: flex; gap: 16px">
	<Button
		sound={false}
		onclick={() => toaster('Received "Sniper CR" !', { description: 'Added to inventory.' })}
	>
		Show Toast
	</Button>
	<Button
		variant="ghost"
		sound={false}
		onclick={() =>
			toaster('Saved to FILE 01', {
				description: 'Rocket Launch Pad Area · 30:30',
				action: { label: 'OK', onAction: () => {} }
			})}
	>
		With Action
	</Button>
</div>
<Toaster {toaster} />
