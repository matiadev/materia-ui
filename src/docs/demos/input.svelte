<script lang="ts">
	import { asset } from '$app/paths';
	import { Input, Label, Window } from '#lib';

	let name = $state('Cloud');
</script>

<div style="display: grid; gap: 0; width: 100%; max-width: 460px">
	<Window compact>
		<Label for="hero-name" style="color: var(--mako-ink); margin: 0">Please enter a name.</Label>
	</Window>
	<Window style="display: flex; align-items: center; gap: 22px; padding: 14px 20px">
		<div class="mako-portrait" style="width: 74px; height: 82px; flex-shrink: 0">
			<img src={asset('portraits/cloud.png')} alt="Cloud" />
		</div>
		<div style="flex: 1">
			<Input id="hero-name" bind:value={name} placeholder="Enter name" />
		</div>
	</Window>
</div>
