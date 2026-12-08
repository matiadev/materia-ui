<script lang="ts">
	import { Button } from '#lib';

	let clicks = $state(0);

	function count() {
		clicks += 1;
	}
</script>

<div style="display: grid; gap: 16px; place-items: center">
	<div style="display: flex; flex-wrap: wrap; gap: 20px; align-items: center">
		<Button onclick={count}>Confirm</Button>
		<Button variant="ghost" onclick={count}>Ghost Action</Button>
		<Button variant="destructive" onclick={count}>Escape</Button>
		<Button disabled>Save</Button>
	</div>
	<div style="display: flex; gap: 20px; align-items: center">
		<Button size="sm" onclick={count}>Small</Button>
		<Button size="md" onclick={count}>Default</Button>
		<Button size="lg" onclick={count}>Large</Button>
	</div>
	<div class="docs-state-readout">Clicks: {clicks}</div>
</div>
