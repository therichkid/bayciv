import { afterEach, expect, it, vi } from 'vitest';
import { facilityState, getFacilities } from './facility.svelte';

const response = (id: number, title: string, totalPages = '1') =>
	Response.json([{ id, title: { rendered: title } }], { headers: { 'X-WP-TotalPages': totalPages } });

afterEach(() => {
	vi.unstubAllGlobals();
	facilityState.facilities = [];
	facilityState.isLoading = false;
});

it('loads paginated WordPress facilities and reuses the sorted result', async () => {
	const requestUrls: string[] = [];
	const fetchMock = vi.fn((url: URL) => {
		requestUrls.push(url.toString());
		return Promise.resolve(requestUrls.length === 1 ? response(1, 'Zulu', '2') : response(2, 'Alpha'));
	});
	vi.stubGlobal('fetch', fetchMock);

	const pending = getFacilities();
	expect(facilityState.isLoading).toBe(true);
	expect((await pending).map(({ id }) => id)).toEqual([2, 1]);
	expect(facilityState.isLoading).toBe(false);
	expect(requestUrls).toEqual([
		'https://admin.bayciv.de/wp-json/wp/v2/einrichtungen?_embed=true&per_page=100',
		'https://admin.bayciv.de/wp-json/wp/v2/einrichtungen?_embed=true&per_page=100&page=2',
	]);

	expect(await getFacilities()).toEqual(facilityState.facilities);
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('does not cache partial data when a later page fails', async () => {
	const fetchMock = vi
		.fn()
		.mockResolvedValueOnce(response(1, 'Zulu', '2'))
		.mockResolvedValueOnce(new Response(null, { status: 500 }))
		.mockResolvedValueOnce(response(2, 'Alpha'));
	vi.stubGlobal('fetch', fetchMock);

	await expect(getFacilities()).rejects.toThrow('HTTP 500');
	expect(facilityState.facilities).toEqual([]);
	expect(facilityState.isLoading).toBe(false);
	expect((await getFacilities()).map(({ id }) => id)).toEqual([2]);
});
