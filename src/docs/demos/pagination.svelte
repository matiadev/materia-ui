<script lang="ts">
	import { Pagination } from '#lib';

	let page = $state(1);
</script>

<div style="display: grid; gap: 12px; place-items: center">
	<Pagination pageCount={10} {page} onPageChange={(next: number) => (page = next)} />
	<span class="mako-muted">Page {page} of 10</span>
</div>
