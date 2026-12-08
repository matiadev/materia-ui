import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import { Gauge, Window } from '#lib';
import Batch2Harness from './harness/batch2-harness.svelte';
import Batch3Harness from './harness/batch3-harness.svelte';
import Batch4Harness from './harness/batch4-harness.svelte';
import CommandListHarness from './harness/command-list-harness.svelte';
import ControlsHarness from './harness/controls-harness.svelte';
import DisplayHarness from './harness/display-harness.svelte';
import DropdownHarness from './harness/dropdown-harness.svelte';
import ShadcnHarness from './harness/shadcn-harness.svelte';
import SoundHarness from './harness/sound-harness.svelte';
import TabsHarness from './harness/tabs-harness.svelte';

describe('@sveltecraft/materia-ui', () => {
	it('renders Window with custom 4-corner gradient CSS variables', async () => {
		const { container } = await render(Window, {
			corners: ['#400080', '#200060', '#100040', '#000010'],
			compact: true
		});
		const win = container.firstElementChild as HTMLElement;
		expect(win.classList).toContain('mako-window');
		expect(win.classList).toContain('mako-window--compact');
		expect(win.style.getPropertyValue('--mako-win-tl')).toBe('#400080');
		expect(win.style.getPropertyValue('--mako-win-br')).toBe('#000010');
	});

	it('supports keyboard navigation and selection in CommandList via ui-sdk', async () => {
		const onSelect = vi.fn();
		await render(CommandListHarness, { onValueChange: onSelect });

		const list = page.getByRole('listbox', { name: 'Main Menu' });
		const itemOpt = page.getByRole('option', { name: 'Item' });
		const magicOpt = page.getByRole('option', { name: 'Magic' });
		const saveOpt = page.getByRole('option', { name: 'Save' });

		await expect.element(list).toHaveClass('mako-list');
		await expect.element(itemOpt).toHaveClass('mako-list-item');
		await expect.element(saveOpt).toHaveAttribute('aria-disabled', 'true');

		(itemOpt.element() as HTMLElement).focus();
		await userEvent.keyboard('{ArrowDown}');
		await expect.element(magicOpt).toHaveFocus();
		await expect.element(magicOpt).toHaveAttribute('data-highlighted');

		await userEvent.keyboard('{Enter}');
		expect(onSelect).toHaveBeenCalledWith('magic');
		await expect.element(magicOpt).toHaveAttribute('aria-selected', 'true');

		await userEvent.keyboard('{ArrowDown}');
		await expect.element(itemOpt).toHaveFocus();
	});

	it('renders Gauge with proper ARIA meter attributes and low-HP warning', async () => {
		await render(Gauge, { variant: 'hp', label: 'HP', value: 200, max: 2000 });
		const meter = page.getByRole('meter');
		await expect.element(meter).toHaveAttribute('aria-valuenow', '200');
		await expect.element(meter).toHaveAttribute('aria-valuemax', '2000');
		await expect.element(meter).toHaveClass('mako-gauge', 'mako-gauge--thin');
		await expect.element(page.getByText('200/2000')).toHaveClass('mako-yellow');
	});

	it('switches panels in Tabs with click and keyboard', async () => {
		const onValueChange = vi.fn();
		await render(TabsHarness, { onValueChange });

		await expect.element(page.getByText('Potion x10')).toBeVisible();
		await expect
			.element(page.getByRole('tablist', { name: 'Item actions' }))
			.toHaveClass('mako-tabs-list');
		const useTab = page.getByRole('tab', { name: 'Use' });
		const keyTab = page.getByRole('tab', { name: 'Key Items' });
		const arrangeTab = page.getByRole('tab', { name: 'Arrange' });
		await expect.element(useTab).toHaveClass('mako-tabs-tab');
		await expect.element(useTab).toHaveAttribute('aria-selected', 'true');

		await keyTab.click();
		await expect.element(page.getByText('Lunar Harp')).toBeVisible();
		await expect.element(keyTab).toHaveAttribute('aria-selected', 'true');
		expect(onValueChange).toHaveBeenCalledWith('key');

		await userEvent.keyboard('{ArrowRight}');
		await expect.element(arrangeTab).toHaveFocus();
		await expect.element(arrangeTab).toHaveAttribute('aria-selected', 'true');
		await expect.element(page.getByText('Sort list')).toBeVisible();

		await userEvent.keyboard('{ArrowRight}');
		await expect.element(useTab).toHaveFocus();
		await expect.element(page.getByText('Potion x10')).toBeVisible();
	});

	it('toggles Switch and adjusts Slider', async () => {
		const onChecked = vi.fn();
		const onSlider = vi.fn();
		await render(ControlsHarness, { onCheckedChange: onChecked, onSliderChange: onSlider });

		const sw = page.getByRole('switch', { name: 'Sound' });
		await expect.element(sw).toHaveAttribute('aria-checked', 'true');
		await expect.element(sw).toHaveClass('mako-switch');
		await sw.click();
		expect(onChecked).toHaveBeenCalledWith(false);
		await expect.element(sw).toHaveAttribute('aria-checked', 'false');

		const slider = page.getByRole('slider', { name: 'Battle speed' });
		await expect.element(slider).toHaveValue('50');
		expect(slider.element().closest('.mako-slider-thumb')).not.toBeNull();
		expect(slider.element().closest('.mako-slider')).not.toBeNull();
		(slider.element() as HTMLElement).focus();
		await userEvent.keyboard('{ArrowRight}');
		await expect.element(slider).toHaveValue('51');
		expect(onSlider).toHaveBeenCalledWith(51);
	});

	it('renders Button, DialogBox, CharacterCard, StatTable, Counter, Banner', async () => {
		const onClick = vi.fn();
		await render(DisplayHarness, { onclick: onClick });

		const button = page.getByRole('button', { name: 'Confirm' });
		await expect.element(button).toHaveClass('mako-button');
		await button.click();
		expect(onClick).toHaveBeenCalledTimes(1);
		await expect.element(page.getByText('Keeper')).toHaveClass('mako-dialog-title');
		await expect.element(page.getByText('Aether')).toBeInTheDocument();
		await expect.element(page.getByText('+2')).toHaveClass('mako-yellow');
		await expect.element(page.getByText('30:30:46')).toHaveClass('mako-num');
		const banner = page.getByRole('status');
		await expect.element(banner).toBeInTheDocument();
		expect(banner.element().textContent).toContain('Sniper CR');
		await expect.element(banner).toHaveClass('mako-window', 'mako-banner');
		await expect.element(banner).toHaveAttribute('aria-live', 'polite');
	});

	it('renders and interacts with the 12 shadcn-style components', async () => {
		const onCheck = vi.fn();
		const onRadio = vi.fn();
		await render(ShadcnHarness, { onCheck, onRadio });

		await expect.element(page.getByRole('alert')).toHaveClass('mako-alert', 'mako-alert--warning');
		await expect.element(page.getByRole('progressbar')).toHaveClass('mako-gauge');
		await expect.element(page.getByRole('separator')).toHaveClass('mako-separator');
		await expect.element(page.getByLabelText('Name')).toHaveValue('Cloud');
		await expect.element(page.getByLabelText('Name')).toHaveClass('mako-input');

		const checkbox = page.getByRole('checkbox', { name: 'Link All' });
		await expect.element(checkbox).toHaveClass('mako-checkbox');
		await checkbox.click();
		expect(onCheck).toHaveBeenCalledWith(true);
		await expect.element(checkbox).toHaveAttribute('aria-checked', 'true');
		await checkbox.click();
		expect(onCheck).toHaveBeenLastCalledWith(false);

		const slot2 = page.getByRole('radio', { name: 'SLOT 2' });
		await expect.element(slot2).toHaveClass('mako-radio');
		await slot2.click();
		expect(onRadio).toHaveBeenCalledWith('s2');
		await expect.element(slot2).toHaveAttribute('aria-checked', 'true');
		await expect
			.element(page.getByRole('radiogroup', { name: 'Slot' }))
			.toHaveAttribute('data-orientation', 'vertical');
	});

	it('picks an option from Select', async () => {
		const onSelect = vi.fn();
		await render(ShadcnHarness, { onSelect });

		const trigger = page.getByRole('combobox', { name: 'Arrange' });
		await expect.element(trigger).toHaveClass('mako-select-trigger');
		await expect.element(trigger).toHaveTextContent('Field');
		await trigger.click();
		const battle = page.getByRole('option', { name: 'Battle' });
		await expect.element(battle).toHaveClass('mako-select-item');
		await expect
			.element(page.getByRole('listbox'))
			.toHaveClass('mako-window', 'mako-select-content');
		await battle.click();
		expect(onSelect).toHaveBeenCalledWith('battle');
		await expect.element(trigger).toHaveTextContent('Battle');
		await expect.element(page.getByRole('option', { name: 'Battle' })).not.toBeInTheDocument();
	});

	it('renders and interacts with batch 2 components (Accordion, Avatar, Breadcrumb, Table, Textarea, Toggle)', async () => {
		const onToggle = vi.fn();
		await render(Batch2Harness, { onToggle });

		await expect.element(page.getByText('Buster Sword')).toBeVisible();
		await expect
			.element(page.getByRole('button', { name: 'Weapons' }))
			.toHaveClass('mako-accordion-trigger');
		await expect
			.element(page.getByRole('button', { name: 'Weapons' }))
			.toHaveAttribute('aria-expanded', 'true');
		await expect.element(page.getByText('CL')).toBeInTheDocument();
		await expect.element(page.getByText('Equip')).toBeInTheDocument();
		await expect.element(page.getByText('Potion')).toBeInTheDocument();
		await expect.element(page.getByLabelText('Note')).toHaveValue('Midgar');

		const toggle = page.getByRole('button', { name: 'attack' });
		await expect.element(toggle).toHaveClass('mako-toggle');
		await toggle.click();
		expect(onToggle).toHaveBeenCalledWith(['attack']);
		await expect.element(toggle).toHaveAttribute('aria-pressed', 'true');
	});

	it('opens DropdownMenu with DropdownMenuLabel without crashing', async () => {
		const onAction = vi.fn();
		await render(DropdownHarness, { onAction });

		const trigger = page.getByRole('button', { name: 'Arrange' });
		await trigger.click();
		await expect.element(page.getByText('Sort By')).toBeVisible();
		await expect.element(trigger).toHaveAttribute('aria-expanded', 'true');
		const item = page.getByRole('menuitem', { name: 'Field' });
		await expect.element(item).toHaveClass('mako-menu-item');
		await item.click();
		expect(onAction).toHaveBeenCalledWith('Field');
	});

	it('renders and interacts with batch 3 components (Collapsible, Combobox, ContextMenu, Drawer, HoverCard, InputOTP, Menubar, Pagination, Skeleton, Spinner)', async () => {
		const onPageChange = vi.fn();
		const onMenuAction = vi.fn();
		const onContextAction = vi.fn();
		await render(Batch3Harness, { onPageChange, onMenuAction, onContextAction });

		const collapsible = page.getByRole('button', { name: 'Equipment Details' });
		await expect.element(collapsible).toHaveClass('mako-collapsible-trigger');
		await collapsible.click();
		await expect.element(page.getByText('Buster Sword')).toBeVisible();
		await expect.element(collapsible).toHaveAttribute('aria-expanded', 'true');

		await expect
			.element(page.getByRole('combobox', { name: 'Equip Materia' }))
			.toHaveClass('mako-input');

		await page.getByText('Weapon Target').click({ button: 'right' });
		await page.getByRole('menuitem', { name: 'Equip' }).click();
		expect(onContextAction).toHaveBeenCalledWith('Equip');

		await page.getByRole('button', { name: 'Open Drawer' }).click();
		await expect.element(page.getByText('Active Party')).toBeVisible();
		await expect.element(page.getByRole('dialog')).toHaveClass('mako-drawer-content');
		await page.getByRole('button', { name: 'Close' }).click();
		await expect.element(page.getByText('Active Party')).not.toBeInTheDocument();

		await expect.element(page.getByText('Buster Link')).toHaveClass('mako-hover-trigger');

		await expect.element(page.getByLabelText('Reactor Code')).toBeInTheDocument();

		await page.getByRole('menuitem', { name: 'Item' }).click();
		await page.getByRole('menuitem', { name: 'Use' }).click();
		expect(onMenuAction).toHaveBeenCalledWith('Use');

		await page.getByRole('button', { name: /Next/i }).click();
		expect(onPageChange).toHaveBeenCalledWith(2);

		const skel = page.getByTestId('skel');
		await expect.element(skel).toHaveClass('mako-skeleton');
		await expect.element(skel).toHaveAttribute('aria-hidden', 'true');
		await expect.element(skel).toHaveStyle({ width: '80px', height: '20px' });
		await expect
			.element(page.getByRole('status', { name: 'Loading save' }))
			.toHaveClass('mako-spinner');
	});

	it('toggles SoundProvider state and safely invokes play() in headless environments', async () => {
		await render(SoundHarness);

		await expect.element(page.getByTestId('sfx-state')).toHaveTextContent('on');
		await page.getByRole('button', { name: 'Play Confirm' }).click();
		await page.getByRole('button', { name: 'Toggle SFX' }).click();
		await expect.element(page.getByTestId('sfx-state')).toHaveTextContent('off');
	});

	it('renders and interacts with batch 4 components (ButtonGroup, Calendar, Chart, DataTable, DatePicker, Field, InputGroup, NavigationMenu, Resizable)', async () => {
		const onSelectDate = vi.fn();
		await render(Batch4Harness, { onSelectDate });

		const group = page.getByRole('group');
		await expect.element(group).toHaveClass('mako-button-group');
		await expect.element(group).toHaveAttribute('data-orientation', 'horizontal');

		await page.getByRole('button', { name: /Jan 31 1997/i }).click();
		expect(onSelectDate).toHaveBeenCalledTimes(1);

		await expect.element(page.getByRole('meter', { name: 'HP' })).toHaveClass('mako-chart-bar');
		await expect
			.element(page.getByRole('meter', { name: 'LIMIT' }))
			.toHaveAttribute('data-full', 'true');

		await page.getByLabelText('Search bag...').fill('Elixir');
		await expect.element(page.getByText('Elixir')).toBeInTheDocument();
		await expect.element(page.getByText('Potion')).not.toBeInTheDocument();

		await expect
			.element(page.getByRole('button', { name: 'Mission date' }))
			.toHaveClass('mako-button');

		await expect.element(page.getByLabelText('Hero')).toHaveValue('36');
		await expect.element(page.getByText('Max level reached')).toBeInTheDocument();
		await expect.element(page.getByText('LV')).toHaveClass('mako-input-addon');

		await page.getByRole('button', { name: 'Party' }).click();
		await expect.element(page.getByText('Status')).toHaveClass('mako-navmenu-link');

		await expect
			.element(page.getByRole('separator', { name: 'Resize panels' }))
			.toHaveClass('mako-resizable-handle');
		await expect.element(page.getByText('Left Pane')).toBeInTheDocument();
		await expect.element(page.getByText('Right Pane')).toBeInTheDocument();
	});
});
