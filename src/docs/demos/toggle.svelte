<script lang="ts">
	import { Toggle, ToggleGroup, Window } from '#lib';

	let modes = $state(['restore']);
</script>

<Window style="display: grid; gap: 14px">
	<div>
		<div class="mako-label--regular" style="margin-bottom: 4px">Magic Order (multi-toggle)</div>
		<ToggleGroup aria-label="Magic categories" multiple bind:value={modes}>
			<Toggle value="restore">restore</Toggle>
			<Toggle value="attack">attack</Toggle>
			<Toggle value="indirect">indirect</Toggle>
		</ToggleGroup>
	</div>
	<div class="docs-state-readout">Active: {modes.join(', ') || 'none'}</div>
</Window>
