<script lang="ts">
	import {
		Accordion,
		AccordionContent,
		AccordionItem,
		AccordionTrigger,
		Avatar,
		AvatarFallback,
		Breadcrumb,
		BreadcrumbItem,
		BreadcrumbList,
		BreadcrumbPage,
		Table,
		TableBody,
		TableCell,
		TableHead,
		TableHeader,
		TableRow,
		Textarea,
		Toggle,
		ToggleGroup
	} from '#lib';

	type Props = { onToggle?: (value: string[]) => void };

	let { onToggle }: Props = $props();
</script>

<Accordion defaultValue={['wep']}>
	<AccordionItem value="wep">
		<AccordionTrigger>Weapons</AccordionTrigger>
		<AccordionContent>Buster Sword</AccordionContent>
	</AccordionItem>
</Accordion>
<Avatar>
	<AvatarFallback>CL</AvatarFallback>
</Avatar>
<Breadcrumb>
	<BreadcrumbList>
		<BreadcrumbItem>
			<BreadcrumbPage>Equip</BreadcrumbPage>
		</BreadcrumbItem>
	</BreadcrumbList>
</Breadcrumb>
<Table>
	<TableHeader>
		<TableRow>
			<TableHead>Item</TableHead>
		</TableRow>
	</TableHeader>
	<TableBody>
		<TableRow>
			<TableCell>Potion</TableCell>
		</TableRow>
	</TableBody>
</Table>
<Textarea aria-label="Note" defaultValue="Midgar" />
<ToggleGroup aria-label="Modes" onValueChange={onToggle}>
	<Toggle value="attack">attack</Toggle>
</ToggleGroup>
