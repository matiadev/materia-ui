<script lang="ts" module>
	import type { Snippet } from 'svelte';

	export type SwitchProps = {
		checked?: boolean;
		defaultChecked?: boolean;
		disabled?: boolean;
		'aria-label': string;
		offLabel?: string | Snippet;
		onLabel?: string | Snippet;
		onCheckedChange?: (checked: boolean) => void;
		class?: string;
	};
</script>

<script lang="ts">
	import { Switch as UiSwitch } from '@ui-sdk/svelte/switch';
	import { playSound } from '../../sound/index.js';

	let {
		checked = $bindable(),
		defaultChecked = false,
		disabled,
		'aria-label': ariaLabel,
		offLabel = 'Off',
		onLabel = 'On',
		onCheckedChange,
		class: className
	}: SwitchProps = $props();
</script>

{#snippet option(label: string | Snippet)}
	{#if typeof label === 'string'}{label}{:else}{@render label()}{/if}
{/snippet}

<UiSwitch
	bind:checked
	defaultChecked={checked === undefined ? defaultChecked : undefined}
	{disabled}
	aria-label={ariaLabel}
	onCheckedChange={(next) => {
		playSound(next ? 'toggleOn' : 'toggleOff');
		onCheckedChange?.(next);
	}}
	class={['mako-switch', className]}
>
	<span class="mako-switch-option mako-switch-option--off">{@render option(offLabel)}</span>
	<span class="mako-switch-option mako-switch-option--on">{@render option(onLabel)}</span>
</UiSwitch>
