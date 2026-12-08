<script lang="ts">
	import {
		Badge,
		Button,
		Card,
		CardContent,
		CardDescription,
		CardFooter,
		CardHeader,
		CardTitle,
		Separator
	} from '#lib';
</script>

<Card style="width: 100%; max-width: 440px">
	<CardHeader>
		<div>
			<CardTitle>General Store</CardTitle>
			<CardDescription>What would you like to buy?</CardDescription>
		</div>
		<Badge variant="cyan">47957 G</Badge>
	</CardHeader>
	<Separator />
	<CardContent>
		<div class="mako-stat-row">
			<span>Potion</span>
			<span class="mako-num">50</span>
		</div>
		<div class="mako-stat-row">
			<span>Phoenix Down</span>
			<span class="mako-num">300</span>
		</div>
		<div class="mako-stat-row">
			<span>Tent</span>
			<span class="mako-num">500</span>
		</div>
	</CardContent>
	<CardFooter>
		<Button variant="ghost">Buy</Button>
		<Button variant="ghost">Sell</Button>
	</CardFooter>
</Card>
