<script lang="ts">
	import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Window } from '#lib';
</script>

<Window style="width: 100%; max-width: 500px">
	<Table>
		<TableHeader>
			<TableRow>
				<TableHead>Item</TableHead>
				<TableHead>Effect</TableHead>
				<TableHead numeric>Qty</TableHead>
			</TableRow>
		</TableHeader>
		<TableBody>
			<TableRow>
				<TableCell>Hi-Potion</TableCell>
				<TableCell>Restores 500 HP</TableCell>
				<TableCell numeric>52</TableCell>
			</TableRow>
			<TableRow>
				<TableCell>Phoenix Down</TableCell>
				<TableCell>Restores life</TableCell>
				<TableCell numeric>7</TableCell>
			</TableRow>
			<TableRow>
				<TableCell>Elixir</TableCell>
				<TableCell>Full HP &amp; MP</TableCell>
				<TableCell numeric>6</TableCell>
			</TableRow>
		</TableBody>
	</Table>
</Window>
