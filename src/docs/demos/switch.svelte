<script lang="ts">
	import { Switch, Window } from '#lib';

	let stereo = $state(true);
	let memory = $state(false);
</script>

<Window style="display: grid; gap: 12px; min-width: 360px">
	<div style="display: grid; grid-template-columns: 140px 1fr; align-items: center">
		<span class="mako-label--regular">Sound</span>
		<Switch aria-label="Sound" offLabel="Mono" onLabel="Stereo" bind:checked={stereo} />
	</div>
	<div style="display: grid; grid-template-columns: 140px 1fr; align-items: center">
		<span class="mako-label--regular">Cursor</span>
		<Switch aria-label="Cursor" offLabel="Initial" onLabel="Memory" bind:checked={memory} />
	</div>
</Window>
