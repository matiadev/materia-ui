<script lang="ts" module>
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	export type CharacterCardProps = HTMLAttributes<HTMLDivElement> & {
		name: string;
		level: number;
		hp: number;
		maxHp: number;
		mp: number;
		maxMp: number;
		expPercent?: number;
		limitPercent?: number;
		limitLevel?: number;
		portrait?: string | Snippet;
	};
</script>

<script lang="ts">
	import { Gauge } from '../gauge/index.js';

	let {
		name,
		level,
		hp,
		maxHp,
		mp,
		maxMp,
		expPercent,
		limitPercent,
		limitLevel = 1,
		portrait,
		class: className,
		...rest
	}: CharacterCardProps = $props();

	const isKo = $derived(hp <= 0);
</script>

{#snippet limitLabel()}
	Limit level <span class="mako-num" style:margin-left="4px">{limitLevel}</span>
{/snippet}

<div class={['mako-character', className]} {...rest}>
	<div class="mako-portrait">
		{#if typeof portrait === 'string'}
			<img src={portrait} alt={name} />
		{:else if portrait}
			{@render portrait()}
		{:else}
			<span class="mako-muted">{name.slice(0, 2).toUpperCase()}</span>
		{/if}
	</div>

	<div style:display="grid" style:gap="1px">
		<div class={isKo ? 'mako-red' : undefined}>{name}</div>
		<div
			style:display="grid"
			style:grid-template-columns="32px 1fr"
			style:align-items="baseline"
			style:gap="4px"
		>
			<span class="mako-label">LV</span>
			<span class="mako-num">{level}</span>
		</div>
		<Gauge variant="hp" label="HP" value={hp} max={maxHp} />
		<Gauge variant="mp" label="MP" value={mp} max={maxMp} />
	</div>

	{#if expPercent !== undefined || limitPercent !== undefined}
		<div style:display="grid" style:gap="6px">
			{#if expPercent !== undefined}
				<Gauge
					variant="exp"
					label="next level"
					value={expPercent}
					max={100}
					showValues={false}
					class="mako-gauge--indented"
				/>
			{/if}
			{#if limitPercent !== undefined}
				<Gauge
					variant="limit"
					label={limitLabel}
					value={limitPercent}
					max={100}
					showValues={false}
					class="mako-gauge--indented"
				/>
			{/if}
		</div>
	{/if}
</div>
