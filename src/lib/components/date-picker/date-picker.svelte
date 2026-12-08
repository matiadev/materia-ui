<script lang="ts" module>
	import type { ClassValue } from 'svelte/elements';

	export interface DatePickerProps {
		value?: Date | null;
		defaultValue?: Date | null;
		onValueChange?: (date: Date) => void;
		placeholder?: string;
		formatDate?: (date: Date) => string;
		disabledDate?: (date: Date) => boolean;
		class?: ClassValue;
	}
</script>

<script lang="ts">
	import { untrack } from 'svelte';
	import {
		Popover as UiPopover,
		PopoverContent as UiPopoverContent,
		PopoverTrigger as UiPopoverTrigger
	} from '@ui-sdk/svelte/popover';
	import { Calendar } from '../calendar/index.js';
	import { playSound } from '../../sound/index.js';

	function defaultFormat(d: Date): string {
		return d.toLocaleDateString('en-US', {
			month: 'short',
			day: 'numeric',
			year: 'numeric'
		});
	}

	let {
		value: controlledValue,
		defaultValue = null,
		onValueChange,
		placeholder = 'Pick a date',
		formatDate = defaultFormat,
		disabledDate,
		class: className
	}: DatePickerProps = $props();

	let open = $state(false);
	let uncontrolledValue = $state<Date | null>(untrack(() => defaultValue));

	const selected = $derived(controlledValue !== undefined ? controlledValue : uncontrolledValue);
</script>

<UiPopover
	{open}
	onOpenChange={(next) => {
		playSound(next ? 'cursor' : 'cancel');
		open = next;
	}}
>
	<UiPopoverTrigger class={['mako-button', className]}>
		<span>{selected ? formatDate(selected) : placeholder}</span>
	</UiPopoverTrigger>
	<UiPopoverContent sideOffset={6} class="mako-datepicker-content">
		<Calendar
			{selected}
			{disabledDate}
			onSelect={(date: Date) => {
				if (controlledValue === undefined) uncontrolledValue = date;
				onValueChange?.(date);
				open = false;
			}}
		/>
	</UiPopoverContent>
</UiPopover>
