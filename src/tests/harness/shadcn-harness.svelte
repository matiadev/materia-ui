<script lang="ts">
	import {
		Alert,
		AlertDescription,
		AlertTitle,
		Badge,
		Card,
		CardContent,
		CardHeader,
		CardTitle,
		Checkbox,
		Input,
		Label,
		Progress,
		RadioGroup,
		RadioGroupItem,
		Select,
		SelectContent,
		SelectItem,
		SelectTrigger,
		SelectValue,
		Separator
	} from '#lib';

	type Props = {
		onCheck?: (checked: boolean) => void;
		onRadio?: (value: string) => void;
		onSelect?: (value: string | null) => void;
	};

	let { onCheck, onRadio, onSelect }: Props = $props();
</script>

<Card>
	<CardHeader>
		<CardTitle>Store</CardTitle>
		<Badge variant="cyan">47957 G</Badge>
	</CardHeader>
	<Separator />
	<CardContent>
		<Alert variant="warning">
			<AlertTitle>Low HP</AlertTitle>
			<AlertDescription>Heal soon</AlertDescription>
		</Alert>
		<Progress variant="exp" label="EXP" value={50} />
		<Checkbox onCheckedChange={onCheck}>Link All</Checkbox>
		<RadioGroup aria-label="Slot" defaultValue="s1" onValueChange={onRadio}>
			<RadioGroupItem value="s1">SLOT 1</RadioGroupItem>
			<RadioGroupItem value="s2">SLOT 2</RadioGroupItem>
		</RadioGroup>
		<Label for="nm">Name</Label>
		<Input id="nm" defaultValue="Cloud" />
		<Select defaultValue="field" onValueChange={onSelect}>
			<SelectTrigger aria-label="Arrange">
				<SelectValue />
			</SelectTrigger>
			<SelectContent>
				<SelectItem value="field">Field</SelectItem>
				<SelectItem value="battle">Battle</SelectItem>
			</SelectContent>
		</Select>
	</CardContent>
</Card>
