<script lang="ts" module>
	import type { Snippet } from 'svelte';

	export type CheckboxProps = {
		checked?: boolean;
		defaultChecked?: boolean;
		disabled?: boolean;
		onCheckedChange?: (checked: boolean) => void;
		'aria-label'?: string;
		class?: string;
		children?: Snippet;
	};
</script>

<script lang="ts">
	import {
		Checkbox as UiCheckbox,
		CheckboxIndicator as UiCheckboxIndicator
	} from '@ui-sdk/svelte/checkbox';
	import { playSound } from '../../sound/index.js';

	let {
		checked = $bindable(),
		defaultChecked,
		disabled,
		onCheckedChange,
		'aria-label': ariaLabel,
		class: className,
		children
	}: CheckboxProps = $props();
</script>

{#snippet box()}
	<UiCheckbox
		bind:checked={() => checked, (next) => (checked = Boolean(next))}
		defaultChecked={checked === undefined ? defaultChecked : undefined}
		{disabled}
		aria-label={children ? undefined : ariaLabel}
		onCheckedChange={(next) => {
			const checkedBool = Boolean(next);
			playSound(checkedBool ? 'confirm' : 'cancel');
			onCheckedChange?.(checkedBool);
		}}
		class="mako-checkbox"
	>
		<UiCheckboxIndicator class="mako-checkbox-indicator" />
	</UiCheckbox>
{/snippet}

{#if children}
	<label class={['mako-checkbox-label', className]}>
		{@render box()}
		<span>{@render children()}</span>
	</label>
{:else}
	{@render box()}
{/if}
