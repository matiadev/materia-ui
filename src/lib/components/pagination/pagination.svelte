<script lang="ts" module>
	import type { ClassValue } from 'svelte/elements';

	export interface PaginationProps {
		pageCount: number;
		page?: number;
		defaultPage?: number;
		onPageChange?: (page: number) => void;
		'aria-label'?: string;
		class?: ClassValue;
	}
</script>

<script lang="ts">
	import {
		Pagination as UiPagination,
		PaginationEllipsis as UiPaginationEllipsis,
		PaginationItem as UiPaginationItem,
		PaginationLink as UiPaginationLink,
		PaginationList as UiPaginationList,
		PaginationNext as UiPaginationNext,
		PaginationPrevious as UiPaginationPrevious
	} from '@ui-sdk/svelte/pagination';
	import { playSound } from '../../sound/index.js';

	let {
		pageCount,
		page,
		defaultPage = 1,
		onPageChange,
		'aria-label': ariaLabel = 'Pagination',
		class: className
	}: PaginationProps = $props();
</script>

<UiPagination
	{pageCount}
	{page}
	defaultPage={page === undefined ? defaultPage : undefined}
	onPageChange={(next) => {
		playSound('confirm');
		onPageChange?.(next);
	}}
	aria-label={ariaLabel}
	class={['mako-window', 'mako-window--compact', className]}
>
	<UiPaginationList class="mako-pagination-list">
		{#snippet children({ items })}
			<UiPaginationItem>
				<UiPaginationPrevious class="mako-pagination-btn mako-pagination-btn--step">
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
					<span>Prev</span>
				</UiPaginationPrevious>
			</UiPaginationItem>

			{#each items as item (item)}
				<UiPaginationItem>
					{#if typeof item === 'number'}
						<UiPaginationLink page={item} class="mako-pagination-btn" />
					{:else}
						<UiPaginationEllipsis class="mako-pagination-ellipsis">...</UiPaginationEllipsis>
					{/if}
				</UiPaginationItem>
			{/each}

			<UiPaginationItem>
				<UiPaginationNext class="mako-pagination-btn mako-pagination-btn--step">
					<span>Next</span>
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
				</UiPaginationNext>
			</UiPaginationItem>
		{/snippet}
	</UiPaginationList>
</UiPagination>
