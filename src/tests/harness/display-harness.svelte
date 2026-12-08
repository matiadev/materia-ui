<script lang="ts">
	import { Banner, Button, CharacterCard, Counter, DialogBox, StatTable } from '#lib';

	type Props = { onclick?: (event: MouseEvent) => void };

	let { onclick }: Props = $props();
</script>

<Button {onclick}>Confirm</Button>
<DialogBox speaker="Keeper" text="Welcome. It's 100 credits a night." />
<CharacterCard
	name="Aether"
	level={48}
	hp={2345}
	maxHp={2345}
	mp={559}
	maxMp={559}
	expPercent={62}
	limitPercent={100}
	limitLevel={2}
/>
<StatTable rows={[{ label: 'Strength', value: 64, delta: 2 }]} />
<Counter items={[{ label: 'Time', value: '30:30:46' }]} />
<Banner>Received "Sniper CR" !</Banner>
