<script lang="ts">
	import { onDestroy } from 'svelte';
	import { Toaster, createToaster } from '#lib';

	const toast = createToaster();

	onDestroy(() => {
		toast.dismiss();
	});
</script>

<button type="button" onclick={() => toast('Materia acquired', { description: 'Got Fire' })}>
	Notify
</button>
<Toaster toaster={toast} />
