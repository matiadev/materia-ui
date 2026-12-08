<script lang="ts">
	import { SoundProvider } from '#lib';
	import SoundConsumer from './sound-consumer.svelte';
</script>

<SoundProvider defaultEnabled>
	<SoundConsumer />
</SoundProvider>
