<script lang="ts">
	import { DatePicker } from '#lib';

	let date = $state<Date | null>(new Date(1997, 0, 31));
</script>

<div style="display: grid; gap: 12px; place-items: center">
	<DatePicker value={date} onValueChange={(next: Date) => (date = next)} />
	<span class="mako-muted">Mission Date: {date ? date.toDateString() : 'Unset'}</span>
</div>
