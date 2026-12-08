<script lang="ts">
	import { asset } from '$app/paths';
	import {
		Avatar,
		AvatarFallback,
		AvatarImage,
		Command,
		CommandItem,
		Drawer,
		DrawerClose,
		DrawerContent,
		DrawerDescription,
		DrawerTitle,
		DrawerTrigger,
		Gauge,
		Window
	} from '#lib';

	const DRAWER_PARTY = [
		{
			name: 'Cloud',
			fallback: 'CL',
			avatar: 'portraits/cloud.png',
			lv: 36,
			hp: 1756,
			maxHp: 1756,
			mp: 263,
			maxMp: 263,
			limit: 100
		},
		{
			name: 'Barret',
			fallback: 'BR',
			avatar: 'portraits/barret.png',
			lv: 34,
			hp: 1840,
			maxHp: 1960,
			mp: 198,
			maxMp: 215,
			limit: 68
		},
		{
			name: 'Cait Sith',
			fallback: 'CS',
			avatar: 'portraits/cait-sith.png',
			lv: 31,
			hp: 1210,
			maxHp: 1620,
			mp: 240,
			maxMp: 280,
			limit: 34
		}
	] as const;

	const BATTLE_HUD_PARTY = [
		{ name: 'Cloud', hp: 2345, maxHp: 2345, mp: 559, maxMp: 559, limit: 22, atb: 100 },
		{ name: 'Cait Sith', hp: 2080, maxHp: 2080, mp: 590, maxMp: 590, limit: 100, atb: 92 },
		{ name: 'Barret', hp: 2067, maxHp: 2067, mp: 458, maxMp: 458, limit: 70, atb: 84 }
	] as const;

	const HUD_COL_HEADER =
		'font-family: var(--mako-font-label); font-size: 13px; letter-spacing: 0.04em; color: #dce8f6; text-shadow: 2px 2px 0 #000; line-height: 1';

	let battleAction = $state('Cloud is ready');
</script>

<div style="display: flex; flex-wrap: wrap; gap: 16px">
	<Drawer side="right">
		<DrawerTrigger>Party Status</DrawerTrigger>
		<DrawerContent frameless>
			<Window compact>
				<DrawerTitle>Active Party</DrawerTitle>
				<DrawerDescription class="mako-muted">Sector 7 · 3 Members Ready</DrawerDescription>
			</Window>

			<Window style="flex: 1; display: flex; flex-direction: column; gap: 18px">
				<div style="display: grid; gap: 18px">
					{#each DRAWER_PARTY as member (member.name)}
						<div
							style="display: grid; grid-template-columns: 78px 1fr; gap: 14px; align-items: center"
						>
							<Avatar size="md">
								<AvatarImage src={asset(member.avatar)} alt={member.name} />
								<AvatarFallback>{member.fallback}</AvatarFallback>
							</Avatar>
							<div style="display: grid; gap: 3px">
								<div style="display: flex; justify-content: space-between; align-items: baseline">
									<span>{member.name}</span>
									<span>
										<span class="mako-label" style="margin-right: 6px">LV</span>
										<span class="mako-num">{member.lv}</span>
									</span>
								</div>
								<Gauge variant="hp" label="HP" value={member.hp} max={member.maxHp} />
								<Gauge variant="mp" label="MP" value={member.mp} max={member.maxMp} />
								<Gauge
									variant="limit"
									label="LIMIT"
									value={member.limit}
									max={100}
									showValues={false}
								/>
							</div>
						</div>
					{/each}
				</div>
				<div style="margin-top: auto; padding-top: 6px">
					<DrawerClose>Close</DrawerClose>
				</div>
			</Window>
		</DrawerContent>
	</Drawer>

	<Drawer side="bottom">
		<DrawerTrigger>Battle HUD</DrawerTrigger>
		<DrawerContent frameless>
			<div style="width: 100%; max-width: 820px; margin: 0 auto 14px; display: grid; gap: 8px">
				<Window
					compact
					style="display: flex; align-items: center; justify-content: space-between; gap: 12px"
				>
					<DrawerTitle style="color: var(--mako-ink)">{battleAction}</DrawerTitle>
					<DrawerClose>Dismiss</DrawerClose>
				</Window>

				<div
					style="position: relative; display: grid; grid-template-columns: 290px 1fr; gap: 0; align-items: stretch"
				>
					<Window
						compact
						style="display: grid; align-content: start; gap: 6px; padding: 8px 14px 12px"
					>
						<div style={HUD_COL_HEADER}>NAME</div>
						<div style="display: grid; gap: 10px; padding-top: 4px">
							{#each BATTLE_HUD_PARTY as m (m.name)}
								<div style="line-height: 0.95">{m.name}</div>
							{/each}
						</div>
					</Window>

					<Window
						compact
						style="position: absolute; left: 146px; top: 6px; z-index: 5; min-width: 138px; padding: 6px 14px 8px 18px"
					>
						<Command
							aria-label="Battle commands"
							defaultValue="Limit"
							onValueChange={(cmd) => {
								if (cmd) battleAction = `Cloud selected ${cmd}!`;
							}}
						>
							<CommandItem value="Limit">
								<span class="mako-limit-text" aria-label="Limit">
									<span>L</span>
									<span>i</span>
									<span>m</span>
									<span>i</span>
									<span>t</span>
								</span>
							</CommandItem>
							<CommandItem value="Magic">Magic</CommandItem>
							<CommandItem value="Summon">Summon</CommandItem>
							<CommandItem value="Item">Item</CommandItem>
						</Command>
					</Window>

					<Window
						compact
						style="display: grid; align-content: start; gap: 6px; padding: 8px 16px 12px"
					>
						<div
							style="display: grid; grid-template-columns: 152px 68px 1fr 1fr; gap: 12px; align-items: end"
						>
							<span style={HUD_COL_HEADER}>HP</span>
							<span style={HUD_COL_HEADER}>MP</span>
							<span style={HUD_COL_HEADER}>LIMIT</span>
							<span style={HUD_COL_HEADER}>TIME</span>
						</div>

						<div style="display: grid; gap: 8px; padding-top: 2px">
							{#each BATTLE_HUD_PARTY as m (m.name)}
								<div
									style="display: grid; grid-template-columns: 152px 68px 1fr 1fr; gap: 12px; align-items: center"
								>
									<Gauge
										variant="hp"
										aria-label="{m.name} HP"
										value={m.hp}
										max={m.maxHp}
										valueText="{m.hp}/{m.maxHp}"
									/>
									<Gauge
										variant="mp"
										aria-label="{m.name} MP"
										value={m.mp}
										max={m.maxMp}
										valueText={String(m.mp)}
									/>
									<Gauge
										variant="limit"
										aria-label="{m.name} Limit"
										value={m.limit}
										max={100}
										showValues={false}
									/>
									<Gauge
										variant="atb"
										aria-label="{m.name} Time"
										value={m.atb}
										max={100}
										showValues={false}
									/>
								</div>
							{/each}
						</div>
					</Window>
				</div>
			</div>
		</DrawerContent>
	</Drawer>
</div>
