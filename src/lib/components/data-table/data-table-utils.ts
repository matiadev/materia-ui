export type SortDirection = 'asc' | 'desc';

export function filterRows<T extends Record<string, unknown>>(
	data: readonly T[],
	query: string,
	searchField: (keyof T & string) | undefined
): T[] {
	const q = query.trim().toLowerCase();
	if (!q || !searchField) return [...data];
	return data.filter((row) =>
		String(row[searchField] ?? '')
			.toLowerCase()
			.includes(q)
	);
}

export function sortRows<T extends Record<string, unknown>>(
	rows: readonly T[],
	sortKey: keyof T | null,
	sortDir: SortDirection
): readonly T[] {
	if (!sortKey) return rows;
	return [...rows].sort((a, b) => {
		const av = a[sortKey];
		const bv = b[sortKey];
		if (typeof av === 'number' && typeof bv === 'number') {
			return sortDir === 'asc' ? av - bv : bv - av;
		}
		const cmp = String(av ?? '').localeCompare(String(bv ?? ''));
		return sortDir === 'asc' ? cmp : -cmp;
	});
}

export function formatCell(value: unknown): string {
	if (typeof value === 'string') return value;
	if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') {
		return String(value);
	}
	return '';
}
