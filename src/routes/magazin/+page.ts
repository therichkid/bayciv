import { getMagazines } from '#lib/magazine.svelte.js';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	const magazines = await getMagazines();

	return { magazines };
};
