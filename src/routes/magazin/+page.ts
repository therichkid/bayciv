import { getMagazines, getMagazineToc } from '#lib/magazine.svelte.js';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	const magazines = await getMagazines();
	const toc = await getMagazineToc();

	return { magazines, toc };
};
