import { describe, expect, it } from 'vitest';
import { filterRows, formatCell, sortRows } from './data-table-utils.js';

type Item = { name: string; price: number; note?: string | null };

const items: Item[] = [
	{ name: 'Potion', price: 50 },
	{ name: 'Elixir', price: 9999 },
	{ name: 'Ether', price: 1500 },
	{ name: 'Hi-Potion', price: 300 }
];

describe('filterRows', () => {
	it('returns a copy of all rows for an empty or blank query', () => {
		const result = filterRows(items, '   ', 'name');
		expect(result).toEqual(items);
		expect(result).not.toBe(items);
	});

	it('returns all rows when there is no search field', () => {
		expect(filterRows(items, 'potion', undefined)).toEqual(items);
	});

	it('matches case-insensitively on a trimmed substring', () => {
		expect(filterRows(items, '  POTION ', 'name').map((r) => r.name)).toEqual([
			'Potion',
			'Hi-Potion'
		]);
	});

	it('stringifies non-string fields and treats nullish as empty', () => {
		expect(filterRows(items, '99', 'price').map((r) => r.name)).toEqual(['Elixir']);
		const rows: Item[] = [
			{ name: 'A', price: 1, note: null },
			{ name: 'B', price: 2, note: 'rare' }
		];
		expect(filterRows(rows, 'rare', 'note').map((r) => r.name)).toEqual(['B']);
	});

	it('returns no rows when nothing matches', () => {
		expect(filterRows(items, 'megalixir', 'name')).toEqual([]);
	});
});

describe('sortRows', () => {
	it('returns the input unchanged without a sort key', () => {
		expect(sortRows(items, null, 'asc')).toBe(items);
	});

	it('sorts numbers ascending and descending', () => {
		expect(sortRows(items, 'price', 'asc').map((r) => r.price)).toEqual([50, 300, 1500, 9999]);
		expect(sortRows(items, 'price', 'desc').map((r) => r.price)).toEqual([9999, 1500, 300, 50]);
	});

	it('sorts strings ascending and descending', () => {
		expect(sortRows(items, 'name', 'asc').map((r) => r.name)).toEqual([
			'Elixir',
			'Ether',
			'Hi-Potion',
			'Potion'
		]);
		expect(sortRows(items, 'name', 'desc').map((r) => r.name)).toEqual([
			'Potion',
			'Hi-Potion',
			'Ether',
			'Elixir'
		]);
	});

	it('does not mutate the input', () => {
		const copy = [...items];
		sortRows(items, 'price', 'desc');
		expect(items).toEqual(copy);
	});
});

describe('formatCell', () => {
	it('formats primitives as strings', () => {
		expect(formatCell('Potion')).toBe('Potion');
		expect(formatCell(42)).toBe('42');
		expect(formatCell(true)).toBe('true');
		expect(formatCell(10n)).toBe('10');
	});

	it('returns an empty string for other values', () => {
		expect(formatCell(null)).toBe('');
		expect(formatCell(undefined)).toBe('');
		expect(formatCell({ a: 1 })).toBe('');
		expect(formatCell(['a'])).toBe('');
	});
});
