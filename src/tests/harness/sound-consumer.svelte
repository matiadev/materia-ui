<script lang="ts">
	import { useSound } from '#lib';

	const sound = useSound();
</script>

<div>
	<span data-testid="sfx-state">{sound.enabled ? 'on' : 'off'}</span>
	<button type="button" onclick={() => sound.setEnabled(!sound.enabled)}>Toggle SFX</button>
	<button type="button" onclick={() => sound.play('confirm')}>Play Confirm</button>
</div>
