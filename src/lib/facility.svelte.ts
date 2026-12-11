import { SvelteURL, SvelteURLSearchParams } from 'svelte/reactivity';
import type { WP_REST_API_Facilities } from './models/wordpress';

const FACILITIES_URL = 'https://admin.bayciv.de/wp-json/wp/v2/einrichtungen';
const PER_PAGE = 100;

export const facilityState = $state<{
	facilities: WP_REST_API_Facilities;
	isLoading: boolean;
}>({
	facilities: [],
	isLoading: false,
});

export const getFacilities = async (): Promise<WP_REST_API_Facilities> => {
	if (facilityState.facilities.length) return facilityState.facilities;

	facilityState.isLoading = true;

	const url = new SvelteURL(FACILITIES_URL);
	const params = new SvelteURLSearchParams({
		_embed: 'true',
		per_page: PER_PAGE.toString(),
	});
	url.search = params.toString();

	try {
		const facilities: WP_REST_API_Facilities = [];
		let totalPages = 1;
		for (let page = 1; page <= totalPages; page++) {
			if (page > 1) url.searchParams.set('page', page.toString());
			const response = await fetch(url);
			if (!response.ok) {
				throw new Error(`Einrichtungen konnten nicht geladen werden (Seite ${page}, HTTP ${response.status}).`);
			}
			if (page === 1) {
				totalPages = Number(response.headers.get('X-WP-TotalPages')) || 1;
			}
			facilities.push(...(await response.json()));
		}

		facilities.sort((a, b) => a.title.rendered.localeCompare(b.title.rendered));
		facilityState.facilities = facilities;
		return facilities;
	} finally {
		facilityState.isLoading = false;
	}
};
