<script lang="ts" module>
	import type { WindowProps } from '../window/index.js';

	export type AlertVariant = 'default' | 'warning' | 'destructive';

	export interface AlertProps extends WindowProps {
		variant?: AlertVariant;
	}
</script>

<script lang="ts">
	import { Window } from '../window/index.js';

	let { variant = 'default', class: className, ...rest }: AlertProps = $props();
</script>

<Window
	role="alert"
	class={['mako-alert', variant !== 'default' && `mako-alert--${variant}`, className]}
	{...rest}
/>
