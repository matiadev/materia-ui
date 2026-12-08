<script lang="ts">
	import { DataTable } from '#lib';
	import type { DataTableColumn } from '#lib';

	interface InventoryItem extends Record<string, unknown> {
		name: string;
		category: string;
		price: number;
		qty: number;
	}

	const INVENTORY_ROWS: InventoryItem[] = [
		{ name: 'Buster Sword', category: 'Weapon', price: 1500, qty: 1 },
		{ name: 'Hardedge', category: 'Weapon', price: 3200, qty: 1 },
		{ name: 'Gatling Gun', category: 'Weapon', price: 1400, qty: 1 },
		{ name: 'Force Stealer', category: 'Weapon', price: 2200, qty: 1 },
		{ name: 'Hi-Potion', category: 'Item', price: 300, qty: 52 },
		{ name: 'Phoenix Down', category: 'Item', price: 300, qty: 18 },
		{ name: 'Ether', category: 'Item', price: 1500, qty: 12 },
		{ name: 'Elixir', category: 'Item', price: 9999, qty: 4 }
	];

	const INVENTORY_COLS: DataTableColumn<InventoryItem>[] = [
		{ key: 'name', header: 'Item', sortable: true },
		{ key: 'category', header: 'Type', sortable: true },
		{ key: 'price', header: 'Gil', sortable: true, align: 'right', render: price },
		{ key: 'qty', header: 'Qty', sortable: true, align: 'right', render: qty }
	];
</script>

{#snippet price(row: InventoryItem)}
	<span>{row.price}</span>
{/snippet}

{#snippet qty(row: InventoryItem)}
	<span>{row.qty}</span>
{/snippet}

<div style="width: 100%; max-width: 580px">
	<DataTable
		columns={INVENTORY_COLS}
		data={INVENTORY_ROWS}
		filterKey="name"
		filterPlaceholder="Filter items..."
		pageSize={4}
	/>
</div>
