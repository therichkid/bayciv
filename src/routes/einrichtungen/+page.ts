import { getFacilities } from '#lib/facility.svelte.js';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	const facilities = await getFacilities();

	return { facilities };
};
