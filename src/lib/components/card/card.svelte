<script lang="ts" module>
	import type { WindowProps } from '../window/index.js';

	export type CardProps = WindowProps;
</script>

<script lang="ts">
	import { Window } from '../window/index.js';

	let { class: className, ...rest }: CardProps = $props();
</script>

<Window class={['mako-card', className]} {...rest} />
