<script lang="ts">
	import { Button, Tooltip, TooltipContent, TooltipTrigger } from '#lib';
</script>

<div style="display: flex; gap: 20px">
	<Tooltip>
		<TooltipTrigger>
			{#snippet render({ props })}
				<Button {...props}>Cure3</Button>
			{/snippet}
		</TooltipTrigger>
		<TooltipContent>Restores HP to all allies (MP: 64)</TooltipContent>
	</Tooltip>
	<Tooltip>
		<TooltipTrigger>
			{#snippet render({ props })}
				<Button variant="ghost" {...props}>PHS</Button>
			{/snippet}
		</TooltipTrigger>
		<TooltipContent>Party Hailing System</TooltipContent>
	</Tooltip>
</div>
