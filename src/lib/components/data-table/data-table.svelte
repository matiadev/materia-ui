<script lang="ts" module>
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export interface DataTableColumn<T> {
		key: keyof T & string;
		header: string;
		sortable?: boolean;
		align?: 'left' | 'right';
		render?: Snippet<[T]>;
	}

	export type DataTableProps<T extends Record<string, unknown>> = {
		columns: readonly DataTableColumn<T>[];
		data: readonly T[];
		filterKey?: keyof T & string;
		filterPlaceholder?: string;
		pageSize?: number;
		class?: ClassValue;
	};
</script>

<script lang="ts" generics="T extends Record<string, unknown>">
	import { Window } from '../window/index.js';
	import { Input } from '../input/index.js';
	import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../table/index.js';
	import { Pagination } from '../pagination/index.js';
	import { playSound } from '../../sound/index.js';
	import { filterRows, formatCell, sortRows, type SortDirection } from './data-table-utils.js';

	let {
		columns,
		data,
		filterKey,
		filterPlaceholder = 'Filter...',
		pageSize = 5,
		class: className
	}: DataTableProps<T> = $props();

	let query = $state('');
	let sortKey = $state<keyof T | null>(null);
	let sortDir = $state<SortDirection>('asc');
	let page = $state(1);

	const searchField = $derived(filterKey ?? columns[0]?.key);
	const filtered = $derived(filterRows(data, query, searchField));
	const sorted = $derived(sortRows(filtered, sortKey, sortDir));

	const pageCount = $derived(Math.max(1, Math.ceil(sorted.length / pageSize)));
	const safePage = $derived(Math.min(page, pageCount));
	const rows = $derived(sorted.slice((safePage - 1) * pageSize, safePage * pageSize));

	function toggleSort(key: keyof T) {
		playSound('cursor');
		if (sortKey === key) {
			sortDir = sortDir === 'asc' ? 'desc' : 'asc';
		} else {
			sortKey = key;
			sortDir = 'asc';
		}
	}

	function setPage(next: number) {
		page = next;
	}
</script>

<div class={['mako-datatable', className]}>
	<Window compact class="mako-datatable-toolbar">
		<Input
			bind:value={
				() => query,
				(next) => {
					query = next ?? '';
					page = 1;
				}
			}
			placeholder={filterPlaceholder}
			aria-label={filterPlaceholder}
			style="max-width: 240px"
		/>
		<span class="mako-muted">{sorted.length} {sorted.length === 1 ? 'entry' : 'entries'}</span>
	</Window>

	<Window compact style="padding: 6px 12px; overflow-x: auto">
		<Table>
			<TableHeader>
				<TableRow>
					{#each columns as col (col.key)}
						<TableHead style="text-align: {col.align ?? 'left'}">
							{#if col.sortable}
								<button
									type="button"
									class="mako-datatable-sort"
									onclick={() => toggleSort(col.key)}
								>
									<span>{col.header}</span>
									{#if sortKey === col.key}
										<svg
											viewBox="0 0 9 6"
											width="11"
											height="7"
											shape-rendering="crispEdges"
											aria-hidden="true"
											style:transform={sortDir === 'asc' ? 'rotate(180deg)' : undefined}
											style:filter="drop-shadow(2px 2px 0 #000)"
										>
											<rect x="0" y="0" width="9" height="1" fill="currentColor" />
											<rect x="1" y="1" width="7" height="1" fill="currentColor" />
											<rect x="2" y="2" width="5" height="1" fill="currentColor" />
											<rect x="3" y="3" width="3" height="1" fill="currentColor" />
											<rect x="4" y="4" width="1" height="1" fill="currentColor" />
										</svg>
									{/if}
								</button>
							{:else}
								{col.header}
							{/if}
						</TableHead>
					{/each}
				</TableRow>
			</TableHeader>
			<TableBody>
				{#if rows.length > 0}
					{#each rows as row, idx (idx)}
						<TableRow>
							{#each columns as col (col.key)}
								<TableCell style="text-align: {col.align ?? 'left'}">
									{#if col.render}
										{@render col.render(row)}
									{:else}
										{formatCell(row[col.key])}
									{/if}
								</TableCell>
							{/each}
						</TableRow>
					{/each}
				{:else}
					<TableRow>
						<TableCell colspan={columns.length} class="mako-muted">No matching items.</TableCell>
					</TableRow>
				{/if}
			</TableBody>
		</Table>
	</Window>

	{#if pageCount > 1}
		<div class="mako-datatable-footer" style="margin-top: 8px">
			<Pagination {pageCount} page={safePage} onPageChange={setPage} />
		</div>
	{/if}
</div>
