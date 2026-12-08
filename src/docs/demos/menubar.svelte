<script lang="ts">
	import {
		Menubar,
		MenubarContent,
		MenubarItem,
		MenubarMenu,
		MenubarSeparator,
		MenubarTrigger
	} from '#lib';

	let last = $state('Select a menu command');
</script>

<div style="display: grid; gap: 12px; place-items: center">
	<Menubar aria-label="Main commands">
		<MenubarMenu onAction={(val) => (last = `Item -> ${val}`)}>
			<MenubarTrigger>Item</MenubarTrigger>
			<MenubarContent>
				<MenubarItem value="Use">Use</MenubarItem>
				<MenubarItem value="Arrange">Arrange</MenubarItem>
				<MenubarSeparator />
				<MenubarItem value="Key Items">Key Items</MenubarItem>
			</MenubarContent>
		</MenubarMenu>

		<MenubarMenu onAction={(val) => (last = `Magic -> ${val}`)}>
			<MenubarTrigger>Magic</MenubarTrigger>
			<MenubarContent>
				<MenubarItem value="Restore">Restore</MenubarItem>
				<MenubarItem value="Fire">Fire</MenubarItem>
				<MenubarItem value="Ice">Ice</MenubarItem>
				<MenubarItem value="Bolt">Bolt</MenubarItem>
			</MenubarContent>
		</MenubarMenu>

		<MenubarMenu onAction={(val) => (last = `Equip -> ${val}`)}>
			<MenubarTrigger>Equip</MenubarTrigger>
			<MenubarContent>
				<MenubarItem value="Weapon">Weapon</MenubarItem>
				<MenubarItem value="Armor">Armor</MenubarItem>
				<MenubarItem value="Accessory">Accessory</MenubarItem>
			</MenubarContent>
		</MenubarMenu>
	</Menubar>
	<span class="mako-muted">{last}</span>
</div>
