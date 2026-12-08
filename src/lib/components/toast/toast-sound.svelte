<script lang="ts">
	import { onMount } from 'svelte';
	import { playSound } from '../../sound/index.js';

	onMount(() => {
		playSound('toast');
	});
</script>
