<script lang="ts" module>
	import type { ClassValue } from 'svelte/elements';

	export interface CalendarProps {
		selected?: Date | null;
		defaultSelected?: Date | null;
		onSelect?: (date: Date) => void;
		defaultMonth?: Date;
		disabledDate?: (date: Date) => boolean;
		class?: ClassValue;
	}
</script>

<script lang="ts">
	import { untrack } from 'svelte';
	import { playSound } from '../../sound/index.js';
	import { MONTHS, WEEKDAYS, buildMonthGrid, isSameDay } from './calendar-utils.js';

	let {
		selected: controlledSelected,
		defaultSelected = null,
		onSelect,
		defaultMonth,
		disabledDate,
		class: className
	}: CalendarProps = $props();

	const today = new Date();
	let uncontrolledSelected = $state<Date | null>(untrack(() => defaultSelected));
	const selected = $derived(
		controlledSelected !== undefined ? controlledSelected : uncontrolledSelected
	);

	const initialAnchor = untrack(() => defaultMonth ?? selected ?? today);
	let viewYear = $state(initialAnchor.getFullYear());
	let viewMonth = $state(initialAnchor.getMonth());

	const days = $derived(buildMonthGrid(viewYear, viewMonth));

	function stepMonth(delta: number) {
		playSound('cursor');
		const next = new Date(viewYear, viewMonth + delta, 1);
		viewYear = next.getFullYear();
		viewMonth = next.getMonth();
	}

	function pickDate(date: Date) {
		if (disabledDate?.(date)) {
			playSound('error');
			return;
		}
		playSound('confirm');
		if (controlledSelected === undefined) {
			uncontrolledSelected = date;
		}
		if (date.getMonth() !== viewMonth || date.getFullYear() !== viewYear) {
			viewYear = date.getFullYear();
			viewMonth = date.getMonth();
		}
		onSelect?.(date);
	}
</script>

<div
	role="application"
	aria-label={`${MONTHS[viewMonth]} ${viewYear}`}
	class={['mako-window', 'mako-calendar', className]}
>
	<div class="mako-calendar-header">
		<button
			type="button"
			class="mako-calendar-nav"
			aria-label="Previous month"
			onclick={() => stepMonth(-1)}
		>
			<svg
				viewBox="0 0 6 9"
				width="9"
				height="13"
				shape-rendering="crispEdges"
				aria-hidden="true"
				style:filter="drop-shadow(2px 2px 0 #000)"
			>
				<rect x="4" y="0" width="1" height="9" fill="currentColor" />
				<rect x="3" y="1" width="1" height="7" fill="currentColor" />
				<rect x="2" y="2" width="1" height="5" fill="currentColor" />
				<rect x="1" y="3" width="1" height="3" fill="currentColor" />
				<rect x="0" y="4" width="1" height="1" fill="currentColor" />
			</svg>
		</button>

		<div class="mako-calendar-month">{MONTHS[viewMonth]} {viewYear}</div>

		<button
			type="button"
			class="mako-calendar-nav"
			aria-label="Next month"
			onclick={() => stepMonth(1)}
		>
			<svg
				viewBox="0 0 6 9"
				width="9"
				height="13"
				shape-rendering="crispEdges"
				aria-hidden="true"
				style:filter="drop-shadow(2px 2px 0 #000)"
			>
				<rect x="0" y="0" width="1" height="9" fill="currentColor" />
				<rect x="1" y="1" width="1" height="7" fill="currentColor" />
				<rect x="2" y="2" width="1" height="5" fill="currentColor" />
				<rect x="3" y="3" width="1" height="3" fill="currentColor" />
				<rect x="4" y="4" width="1" height="1" fill="currentColor" />
			</svg>
		</button>
	</div>

	<div class="mako-calendar-weekdays" role="row">
		{#each WEEKDAYS as day (day)}
			<div role="columnheader" class="mako-calendar-weekday">
				{day}
			</div>
		{/each}
	</div>

	<div class="mako-calendar-grid" role="grid">
		{#each days as { date, outside } (date.toISOString())}
			{@const isSelected = isSameDay(selected, date)}
			{@const isToday = isSameDay(today, date)}
			{@const isDisabled = Boolean(disabledDate?.(date))}
			<button
				type="button"
				class="mako-calendar-day"
				disabled={isDisabled}
				aria-pressed={isSelected}
				aria-label={date.toDateString()}
				data-outside={outside ? '' : undefined}
				data-today={isToday ? '' : undefined}
				data-selected={isSelected ? '' : undefined}
				onclick={() => pickDate(date)}
			>
				{date.getDate()}
			</button>
		{/each}
	</div>
</div>
