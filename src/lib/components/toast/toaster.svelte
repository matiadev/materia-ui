<script lang="ts" module>
	import type { Toaster as ToasterStore, ToastContent } from '@ui-sdk/svelte/toast';
	import type { ClassValue } from 'svelte/elements';

	export type ToasterInstance<T = ToastContent> = ToasterStore<T>;

	export type ToasterProps<T = ToastContent> = {
		toaster: ToasterInstance<T>;
		class?: ClassValue;
	};
</script>

<script lang="ts" generics="T = ToastContent">
	import {
		Toast as UiToast,
		ToastAction as UiToastAction,
		ToastDescription as UiToastDescription,
		ToastRegion as UiToastRegion,
		ToastTitle as UiToastTitle
	} from '@ui-sdk/svelte/toast';
	import ToastSound from './toast-sound.svelte';

	let { toaster, class: className }: ToasterProps<T> = $props();
</script>

<UiToastRegion {toaster} class={['mako-toast-region', className]}>
	<UiToast class="mako-window mako-toast">
		<ToastSound />
		<div style="display: grid; gap: 2px">
			<UiToastTitle class="mako-toast-title" />
			<UiToastDescription class="mako-toast-desc" />
		</div>
		<UiToastAction class="mako-button mako-button--ghost" />
	</UiToast>
</UiToastRegion>
