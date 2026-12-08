<script lang="ts">
	import { Button, FieldLabel, Input, InputGroup, InputGroupAddon, Window } from '#lib';

	let amount = $state('1500');
</script>

<Window style="width: 100%; max-width: 420px; display: grid; gap: 14px">
	<FieldLabel for="ig-gil">Wager Amount</FieldLabel>
	<InputGroup>
		<InputGroupAddon>GIL</InputGroupAddon>
		<Input id="ig-gil" bind:value={amount} />
		<Button size="sm" onclick={() => (amount = '9999')}>Max</Button>
	</InputGroup>
</Window>
