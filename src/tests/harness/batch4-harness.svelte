<script lang="ts">
	import {
		Button,
		ButtonGroup,
		Calendar,
		Chart,
		DataTable,
		DatePicker,
		Field,
		FieldDescription,
		FieldError,
		FieldLabel,
		Input,
		InputGroup,
		InputGroupAddon,
		NavigationMenu,
		NavigationMenuContent,
		NavigationMenuItem,
		NavigationMenuLink,
		NavigationMenuTrigger,
		ResizablePanelGroup
	} from '#lib';

	type Props = {
		onSelectDate?: (date: Date) => void;
		onDatePicked?: (date: Date) => void;
	};

	let { onSelectDate, onDatePicked }: Props = $props();
</script>

<ButtonGroup>
	<Button>Attack</Button>
	<Button>Magic</Button>
</ButtonGroup>

<Calendar defaultMonth={new Date(1997, 0, 1)} onSelect={onSelectDate} />

<Chart
	title="Stats"
	data={[
		{ label: 'HP', value: 80, variant: 'hp' },
		{ label: 'LIMIT', value: 100, variant: 'limit' }
	]}
/>

<DataTable
	columns={[
		{ key: 'name', header: 'Item', sortable: true },
		{ key: 'price', header: 'Gil', sortable: true }
	]}
	data={[
		{ name: 'Potion', price: 50 },
		{ name: 'Elixir', price: 9999 }
	]}
	filterKey="name"
	filterPlaceholder="Search bag..."
/>

<DatePicker placeholder="Mission date" onValueChange={onDatePicked} />

<Field>
	<FieldLabel for="f1">Hero</FieldLabel>
	<InputGroup>
		<InputGroupAddon>LV</InputGroupAddon>
		<Input id="f1" defaultValue="36" />
	</InputGroup>
	<FieldDescription>Current level</FieldDescription>
	<FieldError>Max level reached</FieldError>
</Field>

<NavigationMenu>
	<NavigationMenuItem value="party">
		<NavigationMenuTrigger>Party</NavigationMenuTrigger>
		<NavigationMenuContent>
			<NavigationMenuLink href="#status">Status</NavigationMenuLink>
		</NavigationMenuContent>
	</NavigationMenuItem>
</NavigationMenu>

<ResizablePanelGroup defaultSplit={40}>
	{#snippet first()}
		<div>Left Pane</div>
	{/snippet}
	{#snippet second()}
		<div>Right Pane</div>
	{/snippet}
</ResizablePanelGroup>
