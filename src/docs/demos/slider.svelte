<script lang="ts">
	import { Slider, Window } from '#lib';

	let battleSpeed = $state(52);
	let msgSpeed = $state(70);
</script>

<Window style="display: grid; gap: 14px; width: 100%; max-width: 520px">
	<div style="display: grid; grid-template-columns: 190px 1fr; gap: 12px; align-items: center">
		<span class="mako-label--regular">Battle speed</span>
		<Slider aria-label="Battle speed" minLabel="Fast" maxLabel="Slow" bind:value={battleSpeed} />
	</div>
	<div style="display: grid; grid-template-columns: 190px 1fr; gap: 12px; align-items: center">
		<span class="mako-label--regular">Field message</span>
		<Slider
			aria-label="Field message speed"
			minLabel="Fast"
			maxLabel="Slow"
			bind:value={msgSpeed}
		/>
	</div>
	<div class="docs-state-readout">Battle: {battleSpeed} · Field message: {msgSpeed}</div>
</Window>
