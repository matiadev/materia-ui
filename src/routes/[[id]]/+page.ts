import { error } from '@sveltejs/kit';
import { DOCS } from '../../docs/registry.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => DOCS.map((entry) => ({ id: entry.id }));

export const load: PageLoad = ({ params }) => {
	const id = params.id ?? DOCS[0].id;
	if (!DOCS.some((entry) => entry.id === id)) {
		error(404, 'Component not found');
	}
	return { id };
};
