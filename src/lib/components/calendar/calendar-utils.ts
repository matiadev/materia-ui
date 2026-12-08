export const WEEKDAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'] as const;

export const MONTHS = [
	'January',
	'February',
	'March',
	'April',
	'May',
	'June',
	'July',
	'August',
	'September',
	'October',
	'November',
	'December'
] as const;

export interface MonthGridDay {
	date: Date;
	outside: boolean;
}

export function isSameDay(a: Date | null | undefined, b: Date): boolean {
	if (!a) return false;
	return (
		a.getFullYear() === b.getFullYear() &&
		a.getMonth() === b.getMonth() &&
		a.getDate() === b.getDate()
	);
}

export function buildMonthGrid(year: number, month: number): MonthGridDay[] {
	const firstOfMonth = new Date(year, month, 1);
	const startOffset = firstOfMonth.getDay();
	const grid: MonthGridDay[] = [];
	for (let i = 0; i < 42; i++) {
		const d = new Date(year, month, 1 - startOffset + i);
		grid.push({ date: d, outside: d.getMonth() !== month });
	}
	return grid;
}
