<script lang="ts">
	import { Command, CommandItem, ResizablePanelGroup } from '#lib';

	const details: Record<string, { stats: string; notes: string }> = {
		'Buster Sword': {
			stats: 'ATK +18 · 2 Linked Slots · Growth: Normal',
			notes: "Cloud's starting broadsword. Balanced early-game Materia pairing."
		},
		Hardedge: {
			stats: 'ATK +32 · 4 Slots (1 Linked) · Growth: Normal',
			notes: 'Stolen from SOLDIER:3rd in Shinra HQ. High physical attack.'
		},
		'Force Stealer': {
			stats: 'ATK +36 · 3 Unlinked Slots · Growth: Double',
			notes: 'Doubles AP earned by equipped Materia after every battle.'
		}
	};

	let selected = $state('Buster Sword');
</script>

<ResizablePanelGroup
	direction="vertical"
	defaultSplit={62}
	bareFirst
	style="width: 100%; max-width: 600px; height: 320px"
>
	{#snippet first()}
		<ResizablePanelGroup
			direction="horizontal"
			defaultSplit={42}
			style="width: 100%; height: 100%; min-height: 0"
		>
			{#snippet first()}
				<Command
					aria-label="Weapons"
					value={selected}
					onValueChange={(v: string | null) => {
						if (v) selected = v;
					}}
				>
					<CommandItem value="Buster Sword">Buster Sword</CommandItem>
					<CommandItem value="Hardedge">Hardedge</CommandItem>
					<CommandItem value="Force Stealer">Force Stealer</CommandItem>
				</Command>
			{/snippet}
			{#snippet second()}
				<div style="display: grid; gap: 6px">
					<div style="color: var(--mako-ink-label)">{selected}</div>
					<div>{details[selected].stats}</div>
				</div>
			{/snippet}
		</ResizablePanelGroup>
	{/snippet}
	{#snippet second()}
		<div style="display: grid; gap: 4px">
			<div style="color: var(--mako-ink-label)">Description</div>
			<div>{details[selected].notes}</div>
			<div class="mako-muted">Drag the vertical or horizontal metallic seams to resize.</div>
		</div>
	{/snippet}
</ResizablePanelGroup>
