<script lang="ts" module>
	import type { LabelProps } from '../input/index.js';

	export type FieldLabelProps = LabelProps;
</script>

<script lang="ts">
	import { Label } from '../input/index.js';

	let { ...rest }: FieldLabelProps = $props();
</script>

<Label {...rest} />
