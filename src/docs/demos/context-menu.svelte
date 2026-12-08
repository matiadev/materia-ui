<script lang="ts">
	import {
		ContextMenu,
		ContextMenuContent,
		ContextMenuItem,
		ContextMenuSeparator,
		ContextMenuTrigger,
		Window
	} from '#lib';

	let action = $state('Right-click the panel above');
</script>

<div style="display: grid; gap: 12px; width: 100%; max-width: 420px">
	<ContextMenu onAction={(val) => (action = `Action: ${val}`)}>
		<ContextMenuTrigger>
			<Window>
				<div style="text-align: center; padding: 14px 8px">
					<div>Buster Sword</div>
					<div class="mako-muted">Right-click for commands</div>
				</div>
			</Window>
		</ContextMenuTrigger>
		<ContextMenuContent>
			<ContextMenuItem value="Equip">Equip</ContextMenuItem>
			<ContextMenuItem value="Materia">Materia</ContextMenuItem>
			<ContextMenuItem value="Arrange">Arrange</ContextMenuItem>
			<ContextMenuSeparator />
			<ContextMenuItem value="Remove">Remove</ContextMenuItem>
		</ContextMenuContent>
	</ContextMenu>
	<span class="mako-muted">{action}</span>
</div>
