<script lang="ts">
	import {
		NavigationMenu,
		NavigationMenuContent,
		NavigationMenuItem,
		NavigationMenuLink,
		NavigationMenuTrigger
	} from '#lib';

	let dest = $state('Select a destination');

	function go(event: MouseEvent, next: string) {
		event.preventDefault();
		dest = next;
	}
</script>

<div style="display: grid; gap: 12px; place-items: center">
	<NavigationMenu>
		<NavigationMenuItem value="party">
			<NavigationMenuTrigger>Party</NavigationMenuTrigger>
			<NavigationMenuContent>
				<div style="display: grid; gap: 4px">
					<NavigationMenuLink href="#status" onclick={(e: MouseEvent) => go(e, 'Party -> Status')}>
						<span>Status</span>
						<span class="mako-muted">Inspect HP, MP, and Limit level</span>
					</NavigationMenuLink>
					<NavigationMenuLink
						href="#materia"
						onclick={(e: MouseEvent) => go(e, 'Party -> Materia')}
					>
						<span>Materia</span>
						<span class="mako-muted">Link Magic, Support, and Summons</span>
					</NavigationMenuLink>
				</div>
			</NavigationMenuContent>
		</NavigationMenuItem>

		<NavigationMenuItem value="world">
			<NavigationMenuTrigger>Locations</NavigationMenuTrigger>
			<NavigationMenuContent>
				<div style="display: grid; gap: 4px">
					<NavigationMenuLink
						href="#midgar"
						onclick={(e: MouseEvent) => go(e, 'Locations -> Midgar')}
					>
						<span>Midgar</span>
						<span class="mako-muted">Sector 7 Slums & Shinra HQ</span>
					</NavigationMenuLink>
					<NavigationMenuLink
						href="#gold-saucer"
						onclick={(e: MouseEvent) => go(e, 'Locations -> Gold Saucer')}
					>
						<span>Gold Saucer</span>
						<span class="mako-muted">Battle Square & Chocobo Racing</span>
					</NavigationMenuLink>
				</div>
			</NavigationMenuContent>
		</NavigationMenuItem>
	</NavigationMenu>
	<span class="mako-muted">{dest}</span>
</div>
