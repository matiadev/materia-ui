import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import { Calendar, DatePicker } from '#lib';
import Batch3Harness from './harness/batch3-harness.svelte';
import Batch4Harness from './harness/batch4-harness.svelte';
import DataTableHarness from './harness/data-table-harness.svelte';
import DialogHarness from './harness/dialog-harness.svelte';
import ToastHarness from './harness/toast-harness.svelte';

function bodyRows(container: HTMLElement): string[] {
	return Array.from(container.querySelectorAll('tbody tr')).map(
		(row) => row.querySelector('td')?.textContent?.trim() ?? ''
	);
}

describe('Dialog', () => {
	it('opens from the trigger and closes with the close button and Escape', async () => {
		const onOpenChange = vi.fn();
		await render(DialogHarness, { onOpenChange });

		const trigger = page.getByRole('button', { name: 'Open Save' });
		await expect.element(trigger).toHaveClass('mako-button');
		await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();

		await trigger.click();
		const dialog = page.getByRole('dialog', { name: 'Save Game' });
		await expect.element(dialog).toBeVisible();
		await expect.element(dialog).toHaveClass('mako-window', 'mako-dialog-content');
		await expect.element(dialog).toHaveAccessibleDescription('Overwrite slot 1?');
		await expect.element(page.getByText('Save Game')).toHaveClass('mako-dialog-title');
		expect(onOpenChange).toHaveBeenLastCalledWith(true);

		await page.getByRole('button', { name: 'Cancel' }).click();
		await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
		expect(onOpenChange).toHaveBeenLastCalledWith(false);

		await trigger.click();
		await expect.element(page.getByRole('dialog')).toBeVisible();
		await userEvent.keyboard('{Escape}');
		await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
		expect(onOpenChange).toHaveBeenCalledTimes(4);
	});
});

describe('Combobox', () => {
	it('filters options as you type and picks one', async () => {
		const onComboboxChange = vi.fn();
		await render(Batch3Harness, { onComboboxChange });

		const input = page.getByRole('combobox', { name: 'Equip Materia' });
		await input.fill('Ic');
		const ice = page.getByRole('option', { name: 'Ice' });
		await expect.element(ice).toBeVisible();
		await expect.element(ice).toHaveClass('mako-combobox-item');
		await expect.element(page.getByRole('option', { name: 'Fire' })).not.toBeInTheDocument();
		await expect.element(page.getByRole('option', { name: 'Lightning' })).not.toBeInTheDocument();

		await ice.click();
		expect(onComboboxChange).toHaveBeenLastCalledWith('Ice');
		await expect.element(input).toHaveValue('Ice');
	});
});

describe('Pagination', () => {
	it('marks the current page and moves with Next, Prev and page links', async () => {
		const onPageChange = vi.fn();
		await render(Batch3Harness, { onPageChange });

		const nav = page.getByRole('navigation', { name: 'Pagination' });
		await expect.element(nav).toHaveClass('mako-window', 'mako-window--compact');
		const page1 = page.getByRole('button', { name: '1', exact: true });
		await expect.element(page1).toHaveClass('mako-pagination-btn');
		await expect.element(page1).toHaveAttribute('aria-current', 'page');

		await page.getByRole('button', { name: /Next/i }).click();
		expect(onPageChange).toHaveBeenLastCalledWith(2);
		await expect
			.element(page.getByRole('button', { name: '2', exact: true }))
			.toHaveAttribute('aria-current', 'page');

		await page.getByRole('button', { name: '4', exact: true }).click();
		expect(onPageChange).toHaveBeenLastCalledWith(4);

		await page.getByRole('button', { name: /Prev/i }).click();
		expect(onPageChange).toHaveBeenLastCalledWith(3);
	});
});

describe('InputOTP', () => {
	it('accepts typed digits and fires onComplete once full', async () => {
		const onOtpComplete = vi.fn();
		const onOtpChange = vi.fn();
		await render(Batch3Harness, { onOtpComplete, onOtpChange, otpDefault: '' });

		const input = page.getByLabelText('Reactor Code');
		await input.click();
		await userEvent.keyboard('12');
		expect(onOtpChange).toHaveBeenLastCalledWith('12');
		expect(onOtpComplete).not.toHaveBeenCalled();
		await userEvent.keyboard('34');
		expect(onOtpComplete).toHaveBeenCalledWith('1234');
		expect(onOtpComplete).toHaveBeenCalledTimes(1);

		const slots = document.querySelectorAll('.mako-otp-slot');
		expect(slots).toHaveLength(4);
		expect(Array.from(slots).map((s) => s.textContent?.trim())).toEqual(['1', '2', '3', '4']);
		expect(document.querySelectorAll('.mako-otp-group')).toHaveLength(2);
		expect(document.querySelector('.mako-otp-sep')?.textContent?.trim()).toBe('-');
	});
});

describe('DataTable', () => {
	it('filters, sorts and paginates rows', async () => {
		const { container } = await render(DataTableHarness);

		expect(container.querySelector('.mako-datatable')).not.toBeNull();
		await expect.element(page.getByText('7 entries')).toBeInTheDocument();
		expect(bodyRows(container)).toHaveLength(5);
		await expect.element(page.getByRole('navigation', { name: 'Pagination' })).toBeVisible();

		const gil = page.getByRole('button', { name: 'Gil' });
		await expect.element(gil).toHaveClass('mako-datatable-sort');
		await gil.click();
		expect(bodyRows(container)).toEqual([
			'Potion',
			'Antidote',
			'Hi-Potion',
			'Phoenix Down',
			'Tent'
		]);
		await gil.click();
		expect(bodyRows(container)[0]).toBe('Elixir');

		await page.getByRole('button', { name: 'Item' }).click();
		expect(bodyRows(container)).toEqual([
			'Antidote',
			'Elixir',
			'Ether',
			'Hi-Potion',
			'Phoenix Down'
		]);

		await page.getByRole('button', { name: '2', exact: true }).click();
		await expect.poll(() => bodyRows(container)).toEqual(['Potion', 'Tent']);

		await page.getByLabelText('Search bag...').fill('potion');
		await expect.element(page.getByText('2 entries')).toBeInTheDocument();
		expect(bodyRows(container)).toEqual(['Hi-Potion', 'Potion']);
		await expect
			.element(page.getByRole('navigation', { name: 'Pagination' }))
			.not.toBeInTheDocument();

		await page.getByLabelText('Search bag...').fill('zzz');
		await expect.element(page.getByText('0 entries')).toBeInTheDocument();
		await expect.element(page.getByText('No matching items.')).toBeInTheDocument();
	});
});

describe('Calendar', () => {
	it('navigates months and selects days', async () => {
		const onSelect = vi.fn();
		await render(Calendar, { defaultMonth: new Date(1997, 0, 1), onSelect });

		const calendar = page.getByRole('application', { name: 'January 1997' });
		await expect.element(calendar).toHaveClass('mako-window', 'mako-calendar');
		const firstOutside = document.querySelector('.mako-calendar-day');
		expect(firstOutside?.getAttribute('aria-label')).toBe(new Date(1996, 11, 29).toDateString());
		expect(firstOutside?.hasAttribute('data-outside')).toBe(true);
		expect(document.querySelectorAll('.mako-calendar-day')).toHaveLength(42);

		await page.getByRole('button', { name: 'Next month' }).click();
		await expect.element(page.getByRole('application', { name: 'February 1997' })).toBeVisible();
		await page.getByRole('button', { name: 'Previous month' }).click();
		await page.getByRole('button', { name: 'Previous month' }).click();
		await expect.element(page.getByRole('application', { name: 'December 1996' })).toBeVisible();

		const day = page.getByRole('button', { name: new Date(1996, 11, 25).toDateString() });
		await expect.element(day).toHaveClass('mako-calendar-day');
		await expect.element(day).toHaveAttribute('aria-pressed', 'false');
		await day.click();
		await expect.element(day).toHaveAttribute('aria-pressed', 'true');
		await expect.element(day).toHaveAttribute('data-selected');
		const picked = onSelect.mock.calls[0][0] as Date;
		expect(picked.toDateString()).toBe(new Date(1996, 11, 25).toDateString());

		await page.getByRole('button', { name: new Date(1997, 0, 2).toDateString() }).click();
		await expect.element(page.getByRole('application', { name: 'January 1997' })).toBeVisible();
		expect(onSelect).toHaveBeenCalledTimes(2);
	});

	it('does not select disabled dates', async () => {
		const onSelect = vi.fn();
		await render(Calendar, {
			defaultMonth: new Date(1997, 0, 1),
			onSelect,
			disabledDate: (d: Date) => d.getDay() === 0
		});
		const sunday = page.getByRole('button', { name: new Date(1997, 0, 5).toDateString() });
		await expect.element(sunday).toBeDisabled();
		expect(onSelect).not.toHaveBeenCalled();
	});
});

describe('DatePicker', () => {
	it('opens the calendar, picks a date and closes', async () => {
		const onValueChange = vi.fn();
		await render(DatePicker, {
			placeholder: 'Mission date',
			defaultValue: new Date(1997, 0, 10),
			onValueChange
		});

		const trigger = page.getByRole('button', { name: 'Jan 10, 1997' });
		await expect.element(trigger).toHaveClass('mako-button');
		await trigger.click();
		await expect.element(page.getByRole('application', { name: 'January 1997' })).toBeVisible();
		await expect
			.element(page.getByRole('button', { name: new Date(1997, 0, 10).toDateString() }))
			.toHaveAttribute('aria-pressed', 'true');
		expect(document.querySelector('.mako-datepicker-content')).not.toBeNull();

		await page.getByRole('button', { name: new Date(1997, 0, 31).toDateString() }).click();
		expect((onValueChange.mock.calls[0][0] as Date).toDateString()).toBe(
			new Date(1997, 0, 31).toDateString()
		);
		await expect.element(page.getByRole('button', { name: 'Jan 31, 1997' })).toBeVisible();
		await expect.element(page.getByRole('application')).not.toBeInTheDocument();
	});

	it('shows the placeholder without a value', async () => {
		await render(DatePicker, { placeholder: 'Mission date' });
		await expect.element(page.getByRole('button', { name: 'Mission date' })).toBeVisible();
	});
});

describe('NavigationMenu', () => {
	it('opens a panel and closes it with Escape', async () => {
		await render(Batch4Harness);

		const nav = page.getByRole('navigation', { name: 'Main navigation' });
		await expect.element(nav).toHaveClass('mako-window', 'mako-navmenu');
		const trigger = page.getByRole('button', { name: 'Party' });
		await expect.element(trigger).toHaveClass('mako-navmenu-trigger');
		await expect.element(trigger).toHaveAttribute('aria-expanded', 'false');

		await trigger.click();
		await expect.element(trigger).toHaveAttribute('aria-expanded', 'true');
		await expect.element(trigger).toHaveAttribute('data-open');
		await expect.element(page.getByRole('link', { name: 'Status' })).toBeVisible();
		expect(document.querySelector('.mako-navmenu-panel')).not.toBeNull();

		await userEvent.keyboard('{Escape}');
		await expect.element(page.getByRole('link', { name: 'Status' })).not.toBeInTheDocument();
		await expect.element(trigger).toHaveAttribute('aria-expanded', 'false');
		await expect.element(trigger).not.toHaveAttribute('data-open');
	});
});

describe('ResizablePanelGroup', () => {
	it('resizes with arrow keys and clamps to the limits', async () => {
		const { container } = await render(Batch4Harness);

		const root = container.querySelector('.mako-resizable');
		expect(root?.getAttribute('data-direction')).toBe('horizontal');
		expect(container.querySelectorAll('.mako-resizable-panel')).toHaveLength(2);

		const handle = page.getByRole('separator', { name: 'Resize panels' });
		await expect.element(handle).toHaveAttribute('aria-valuenow', '40');
		await expect.element(handle).toHaveAttribute('aria-orientation', 'vertical');
		await expect.element(handle).toHaveAttribute('aria-valuemin', '20');
		await expect.element(handle).toHaveAttribute('aria-valuemax', '80');

		(handle.element() as HTMLElement).focus();
		await userEvent.keyboard('{ArrowRight}');
		await expect.element(handle).toHaveAttribute('aria-valuenow', '45');
		await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
		await expect.element(handle).toHaveAttribute('aria-valuenow', '35');
		await userEvent.keyboard('{ArrowLeft}{ArrowLeft}{ArrowLeft}{ArrowLeft}');
		await expect.element(handle).toHaveAttribute('aria-valuenow', '20');
		const firstPanel = container.querySelector<HTMLElement>('.mako-resizable-panel');
		expect(firstPanel?.style.flex).toContain('calc(20% - 5px)');
	});
});

describe('Toaster', () => {
	it('shows a toast with title and description', async () => {
		await render(ToastHarness);

		await page.getByRole('button', { name: 'Notify' }).click();
		const title = page.getByText('Materia acquired');
		await expect.element(title).toBeVisible();
		await expect.element(title).toHaveClass('mako-toast-title');
		await expect.element(page.getByText('Got Fire')).toHaveClass('mako-toast-desc');
		const toast = title.element().closest('.mako-toast');
		expect(toast?.classList.contains('mako-window')).toBe(true);
		expect(toast?.closest('.mako-toast-region')).not.toBeNull();
	});
});
