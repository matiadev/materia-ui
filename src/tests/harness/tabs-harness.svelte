<script lang="ts">
	import { Tab, Tabs, TabsList, TabsPanel } from '#lib';

	type Props = { onValueChange?: (value: string) => void };

	let { onValueChange }: Props = $props();
</script>

<Tabs defaultValue="use" {onValueChange}>
	<TabsList aria-label="Item actions">
		<Tab value="use">Use</Tab>
		<Tab value="key">Key Items</Tab>
		<Tab value="arrange">Arrange</Tab>
	</TabsList>
	<TabsPanel value="use">Potion x10</TabsPanel>
	<TabsPanel value="key">Lunar Harp</TabsPanel>
	<TabsPanel value="arrange">Sort list</TabsPanel>
</Tabs>
