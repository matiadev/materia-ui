<script lang="ts">
	import { Button, ButtonGroup } from '#lib';

	let selected = $state('Attack');
</script>

<div style="display: grid; gap: 16px; place-items: center">
	<ButtonGroup>
		<Button onclick={() => (selected = 'Attack')}>Attack</Button>
		<Button onclick={() => (selected = 'Magic')}>Magic</Button>
		<Button onclick={() => (selected = 'Item')}>Item</Button>
	</ButtonGroup>
	<span class="mako-muted">Last pressed: {selected}</span>
</div>
