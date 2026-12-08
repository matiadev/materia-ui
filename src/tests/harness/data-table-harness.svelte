<script lang="ts">
	import { DataTable } from '#lib';

	const data = [
		{ name: 'Potion', price: 50 },
		{ name: 'Elixir', price: 9999 },
		{ name: 'Ether', price: 1500 },
		{ name: 'Hi-Potion', price: 300 },
		{ name: 'Phoenix Down', price: 300 },
		{ name: 'Antidote', price: 80 },
		{ name: 'Tent', price: 500 }
	];
</script>

<DataTable
	columns={[
		{ key: 'name', header: 'Item', sortable: true },
		{ key: 'price', header: 'Gil', sortable: true, align: 'right' }
	]}
	{data}
	filterKey="name"
	filterPlaceholder="Search bag..."
	pageSize={5}
/>
