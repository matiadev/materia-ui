import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';

const registry = readFileSync(new URL('../docs/registry.ts', import.meta.url), 'utf8');
const ids = [...registry.matchAll(/^\t\tid: '([^']+)',$/gm)].map((match) => match[1]);

const stage = (page: Page): Locator => page.locator('.docs-stage');

async function open(page: Page, id: string): Promise<void> {
	await page.goto(`/${id}`, { waitUntil: 'networkidle' });
	await page.evaluate(() => document.fonts.ready);
}

async function settle(page: Page, hover: boolean): Promise<void> {
	await page.waitForTimeout(700);
	if (!hover) await page.mouse.move(5, 995);
}

test('registry lists component pages', () => {
	expect(ids.length).toBeGreaterThan(40);
});

for (const id of ids) {
	test(`page ${id}`, async ({ page }) => {
		await open(page, id);
		await expect(page).toHaveScreenshot(`page-${id}.png`, { fullPage: true });
	});
}

type Scenario = [string, (page: Page) => Promise<unknown>];

const scenarios: Record<string, Scenario> = {
	'dialog-open': ['dialog', (p) => p.getByRole('button', { name: 'Open Inn Dialog' }).click()],
	'alert-dialog-open': [
		'alert-dialog',
		(p) => p.getByRole('button', { name: 'Overwrite FILE 01' }).click()
	],
	'select-open': ['select', (p) => stage(p).getByRole('combobox').click()],
	'dropdown-open': ['dropdown-menu', (p) => p.getByRole('button', { name: 'Arrange' }).click()],
	'popover-open': ['popover', (p) => p.getByRole('button', { name: 'Inspect Item' }).click()],
	'tooltip-hover': [
		'tooltip',
		async (p) => {
			await p.getByRole('button', { name: 'Cure3' }).hover();
			await p.waitForTimeout(1200);
		}
	],
	'hover-card-hover': [
		'hover-card',
		async (p) => {
			await p.getByText('Buster Sword', { exact: true }).first().hover();
			await p.waitForTimeout(1500);
		}
	],
	'context-menu-open': [
		'context-menu',
		(p) => p.getByText('Right-click for commands').click({ button: 'right' })
	],
	'drawer-right': ['drawer', (p) => p.getByRole('button', { name: 'Party Status' }).click()],
	'drawer-bottom': ['drawer', (p) => p.getByRole('button', { name: 'Battle HUD' }).click()],
	'menubar-open': ['menubar', (p) => p.getByRole('menuitem', { name: 'Magic' }).click()],
	'combobox-open': [
		'combobox',
		async (p) => {
			await stage(p).getByRole('combobox').click();
			await p.keyboard.press('ArrowDown');
		}
	],
	'date-picker-open': ['date-picker', (p) => stage(p).getByRole('button').first().click()],
	'navigation-menu-open': [
		'navigation-menu',
		(p) => p.getByRole('button', { name: 'Party' }).click()
	],
	'accordion-toggle': ['accordion', (p) => p.getByRole('button', { name: 'Armor' }).click()],
	'collapsible-close': [
		'collapsible',
		(p) => p.getByRole('button', { name: 'Equipment Details' }).click()
	],
	'tabs-switch': ['tabs', (p) => p.getByRole('tab', { name: 'Key Items' }).click()],
	'checkbox-toggle': ['checkbox', (p) => p.getByText('Auto-arrange Inventory').click()],
	'switch-toggle': ['switch', (p) => p.getByRole('switch', { name: 'Cursor' }).click()],
	'radio-pick': ['radio-group', (p) => p.getByText('Wait', { exact: true }).click()],
	'toggle-pick': ['toggle', (p) => p.getByRole('button', { name: 'attack' }).click()],
	'progress-minus': ['progress', (p) => p.getByRole('button', { name: '-20%' }).click()],
	'pagination-next': [
		'pagination',
		async (p) => {
			await p.getByRole('button', { name: /Next/ }).click();
			await p.getByRole('button', { name: /Next/ }).click();
		}
	],
	'data-table-sort': [
		'data-table',
		async (p) => {
			await p.getByRole('button', { name: 'Gil' }).click();
			await p.getByRole('button', { name: 'Gil' }).click();
		}
	],
	'data-table-filter': ['data-table', (p) => p.getByRole('textbox').fill('po')],
	'input-otp-type': [
		'input-otp',
		async (p) => {
			await stage(p).getByRole('textbox').first().click();
			await p.keyboard.type('123');
		}
	],
	'command-keys': [
		'command',
		async (p) => {
			await stage(p).getByRole('option', { name: 'Item' }).click();
			await p.keyboard.press('ArrowDown');
			await p.keyboard.press('ArrowDown');
			await p.keyboard.press('Enter');
		}
	],
	'chart-materia': ['chart', (p) => p.getByRole('button', { name: 'Materia Growth' }).click()],
	'toast-show': [
		'toast',
		async (p) => {
			await p.getByRole('button', { name: 'With Action' }).click();
			await p.waitForTimeout(600);
		}
	],
	'calendar-next': ['calendar', (p) => p.getByRole('button', { name: 'Next month' }).click()],
	'code-tab': ['button', (p) => p.getByRole('tab', { name: 'Code' }).click()],
	'search-dialog': ['button', (p) => p.getByRole('button', { name: /Search docs/ }).click()],
	'window-color': [
		'button',
		(p) => p.getByRole('button', { name: 'Customize 4 corner window colors' }).last().click()
	]
};

for (const [name, [id, act]] of Object.entries(scenarios)) {
	test(`interaction ${name}`, async ({ page }) => {
		await open(page, id);
		await act(page);
		await settle(page, name.endsWith('-hover'));
		await expect(page).toHaveScreenshot(`interaction-${name}.png`);
	});
}
