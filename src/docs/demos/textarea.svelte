<script lang="ts">
	import { Label, Textarea, Window } from '#lib';

	let val = $state('Sector 7 slums.\nMeet at Seventh Heaven.');
</script>

<Window style="width: 100%; max-width: 440px; display: grid; gap: 6px">
	<Label for="field-note">Field Note</Label>
	<Textarea id="field-note" bind:value={val} placeholder="Write a message..." />
</Window>
