<script lang="ts">
	import { Calendar } from '#lib';

	let date = $state<Date | null>(new Date());

	const formatted = $derived(
		date
			? date.toLocaleDateString('en-US', {
					weekday: 'short',
					month: 'short',
					day: 'numeric',
					year: 'numeric'
				})
			: 'None'
	);
</script>

<div style="display: grid; gap: 12px; place-items: center; width: 100%">
	<Calendar selected={date} onSelect={(next: Date) => (date = next)} />
	<span class="mako-muted">Selected: {formatted}</span>
</div>
