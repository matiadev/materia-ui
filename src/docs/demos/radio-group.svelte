<script lang="ts">
	import { RadioGroup, RadioGroupItem, Separator, Window } from '#lib';

	let atb = $state('recommended');
	let slot = $state('slot1');
</script>

<Window style="display: grid; gap: 20px; min-width: 380px">
	<div>
		<div class="mako-label--regular" style="margin-bottom: 6px">ATB Mode</div>
		<RadioGroup aria-label="ATB Mode" orientation="horizontal" bind:value={atb}>
			<RadioGroupItem value="active">Active</RadioGroupItem>
			<RadioGroupItem value="recommended">Recommended</RadioGroupItem>
			<RadioGroupItem value="wait">Wait</RadioGroupItem>
		</RadioGroup>
	</div>
	<Separator />
	<div>
		<div class="mako-label--regular" style="margin-bottom: 6px">Memory Card</div>
		<RadioGroup aria-label="Memory Slot" bind:value={slot}>
			<RadioGroupItem value="slot1">SLOT 1</RadioGroupItem>
			<RadioGroupItem value="slot2">SLOT 2</RadioGroupItem>
		</RadioGroup>
	</div>
</Window>
