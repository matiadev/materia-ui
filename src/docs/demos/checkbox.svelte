<script lang="ts">
	import { Checkbox, Window } from '#lib';

	let allLinked = $state(true);
	let autoSave = $state(false);
</script>

<Window style="display: grid; gap: 12px; min-width: 320px">
	<Checkbox bind:checked={allLinked}>Link All Materia</Checkbox>
	<Checkbox bind:checked={autoSave}>Auto-arrange Inventory</Checkbox>
	<Checkbox disabled>Master Command (Locked)</Checkbox>
</Window>
