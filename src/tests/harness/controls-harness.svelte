<script lang="ts">
	import { Slider, Switch } from '#lib';

	type Props = {
		onCheckedChange?: (checked: boolean) => void;
		onSliderChange?: (value: number) => void;
	};

	let { onCheckedChange, onSliderChange }: Props = $props();
</script>

<Switch aria-label="Sound" offLabel="Mono" onLabel="Stereo" defaultChecked {onCheckedChange} />
<Slider
	aria-label="Battle speed"
	minLabel="Fast"
	maxLabel="Slow"
	defaultValue={50}
	onValueChange={onSliderChange}
/>
