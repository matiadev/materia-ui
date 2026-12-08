<script lang="ts">
	import {
		Combobox,
		ComboboxContent,
		ComboboxInput,
		ComboboxItem,
		ComboboxLabel,
		Window
	} from '#lib';

	let value = $state<string | null>('Fire');
</script>

<div style="display: grid; gap: 12px; width: 100%; max-width: 360px">
	<Window>
		<Combobox bind:value>
			<ComboboxLabel>Equip Materia</ComboboxLabel>
			<ComboboxInput placeholder="Search Materia..." />
			<ComboboxContent>
				<ComboboxItem value="Fire">Fire</ComboboxItem>
				<ComboboxItem value="Ice">Ice</ComboboxItem>
				<ComboboxItem value="Bolt">Bolt</ComboboxItem>
				<ComboboxItem value="Restore">Restore</ComboboxItem>
				<ComboboxItem value="All">All</ComboboxItem>
				<ComboboxItem value="Enemy Skill">Enemy Skill</ComboboxItem>
				<ComboboxItem value="Bahamut">Bahamut</ComboboxItem>
			</ComboboxContent>
		</Combobox>
	</Window>
	<span class="mako-muted">Selected: {value ?? 'None'}</span>
</div>
