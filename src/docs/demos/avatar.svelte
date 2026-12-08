<script lang="ts">
	import { asset } from '$app/paths';
	import { Avatar, AvatarFallback, AvatarImage } from '#lib';
</script>

<div style="display: flex; align-items: flex-end; gap: 18px">
	<Avatar size="sm">
		<AvatarImage src={asset('portraits/cloud.png')} alt="Cloud" />
		<AvatarFallback>CL</AvatarFallback>
	</Avatar>
	<Avatar size="md">
		<AvatarImage src={asset('portraits/cait-sith.png')} alt="Cait Sith" />
		<AvatarFallback>CS</AvatarFallback>
	</Avatar>
	<Avatar size="lg">
		<AvatarImage src={asset('portraits/barret.png')} alt="Barret" />
		<AvatarFallback>BR</AvatarFallback>
	</Avatar>
	<Avatar size="md">
		<AvatarFallback>RD</AvatarFallback>
	</Avatar>
</div>
