import { describe, expect, it } from 'vitest';
import { buildMonthGrid, isSameDay } from './calendar-utils.js';

describe('buildMonthGrid', () => {
	it.each([
		[1997, 0],
		[1997, 1],
		[2024, 1],
		[2026, 11],
		[2015, 1]
	])('always returns 42 days for %i-%i', (year, month) => {
		expect(buildMonthGrid(year, month)).toHaveLength(42);
	});

	it('offsets the first day of the month by its weekday', () => {
		const grid = buildMonthGrid(1997, 0);
		const firstInMonth = grid.findIndex((d) => !d.outside);
		expect(firstInMonth).toBe(new Date(1997, 0, 1).getDay());
		expect(grid[firstInMonth].date.getDate()).toBe(1);
		expect(grid[0].date.getDay()).toBe(0);
	});

	it('starts on the 1st with no leading days when the month begins on Sunday', () => {
		const grid = buildMonthGrid(2026, 1);
		expect(grid[0].date.getDate()).toBe(1);
		expect(grid[0].outside).toBe(false);
	});

	it('marks days outside the month and keeps consecutive dates', () => {
		const grid = buildMonthGrid(1997, 0);
		const inside = grid.filter((d) => !d.outside);
		expect(inside).toHaveLength(31);
		expect(inside.every((d) => d.date.getMonth() === 0 && d.date.getFullYear() === 1997)).toBe(
			true
		);
		const leading = grid.slice(0, 3);
		expect(leading.every((d) => d.outside && d.date.getMonth() === 11)).toBe(true);
		expect(leading.map((d) => d.date.getDate())).toEqual([29, 30, 31]);
		const trailing = grid.slice(34);
		expect(trailing.every((d) => d.outside && d.date.getMonth() === 1)).toBe(true);
		for (let i = 1; i < grid.length; i++) {
			const diff = Math.round((grid[i].date.getTime() - grid[i - 1].date.getTime()) / 86400000);
			expect(diff).toBe(1);
		}
	});

	it('handles leap February', () => {
		const inside = buildMonthGrid(2024, 1).filter((d) => !d.outside);
		expect(inside).toHaveLength(29);
	});
});

describe('isSameDay', () => {
	it('compares calendar days and ignores time', () => {
		expect(isSameDay(new Date(1997, 0, 31, 23, 59), new Date(1997, 0, 31, 0, 0))).toBe(true);
	});

	it('returns false for different days, months or years', () => {
		const base = new Date(1997, 0, 31);
		expect(isSameDay(new Date(1997, 0, 30), base)).toBe(false);
		expect(isSameDay(new Date(1997, 1, 31), base)).toBe(false);
		expect(isSameDay(new Date(1998, 0, 31), base)).toBe(false);
	});

	it('returns false for null or undefined', () => {
		expect(isSameDay(null, new Date())).toBe(false);
		expect(isSameDay(undefined, new Date())).toBe(false);
	});
});
