import { getPage } from '#lib/page.svelte.js';
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
	const { slug } = params;

	const page = await getPage(slug);

	if (!page) {
		error(404, 'Diese Seite existiert nicht.');
	}

	return { page };
};
