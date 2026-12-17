import { SvelteDate } from 'svelte/reactivity';
import { afterEach, expect, it, vi } from 'vitest';
import { eventState, getEvents } from './event.svelte';

const from = new SvelteDate('2026-03-01T00:00:00.000Z');
const event = (id: number, date_from: string, time_from = '') => ({ id, acf: { date_from, time_from } });
const response = (events: ReturnType<typeof event>[] = []) =>
	new Response(JSON.stringify(events), { headers: { 'X-WP-Total': String(events.length), 'X-WP-TotalPages': '1' } });

afterEach(() => {
	vi.unstubAllGlobals();
	eventState.byQuery.clear();
});

it.each([true, false])('requests one date-sorted page filtered by is_main_event=%s', async (isMainEvent) => {
	const fetchMock = vi.fn<(input: RequestInfo | URL) => Promise<Response>>().mockResolvedValue(response());
	vi.stubGlobal('fetch', fetchMock);

	await getEvents(from, undefined, 1, isMainEvent);
	const params = new URL(fetchMock.mock.calls[0][0].toString()).searchParams;
	expect(params.get('date_from')).toBe('2026-03-01');
	expect(params.get('page')).toBe('1');
	expect(params.get('per_page')).toBe('20');
	expect(params.get('is_main_event')).toBe(String(isMainEvent));
	expect([...params.keys()].some((key) => key.startsWith('filter['))).toBe(false);
	expect(params.get('_embed')).toBe(isMainEvent ? 'wp:term,wp:featuredmedia' : 'wp:term');
});

it('keeps concurrent main, regular and unfiltered requests and their caches separate', async () => {
	const fetchMock = vi
		.fn<(input: RequestInfo | URL) => Promise<Response>>()
		.mockResolvedValueOnce(response([event(1, '2026-03-01')]))
		.mockResolvedValueOnce(response([event(2, '2026-03-01')]))
		.mockResolvedValueOnce(response([event(3, '2026-03-01')]));
	vi.stubGlobal('fetch', fetchMock);

	const requestEventIds = async () => {
		const pages = await Promise.all([true, false, undefined].map((filter) => getEvents(from, undefined, 1, filter)));
		return pages.map(({ events }) => events[0].id);
	};

	expect(await requestEventIds()).toEqual([1, 2, 3]);
	expect(await requestEventIds()).toEqual([1, 2, 3]);
	expect(fetchMock).toHaveBeenCalledTimes(3);
	expect(new URL(fetchMock.mock.calls[2][0].toString()).searchParams.has('is_main_event')).toBe(false);
});

it('preserves the order returned by the endpoint', async () => {
	vi.stubGlobal(
		'fetch',
		vi
			.fn()
			.mockResolvedValue(
				response([event(1, '2026-03-02', '09:00'), event(2, '2026-03-01', '16:00'), event(3, '2026-03-01', '10:00')]),
			),
	);
	expect((await getEvents(from)).events.map((item) => item.id)).toEqual([1, 2, 3]);
});

it('requests category and date filters together and caches category results separately', async () => {
	const fetchMock = vi
		.fn<typeof fetch>()
		.mockResolvedValueOnce(response([event(1, '2026-03-01')]))
		.mockResolvedValueOnce(response([event(2, '2026-03-02')]))
		.mockResolvedValueOnce(response([event(3, '2026-03-03')]));
	vi.stubGlobal('fetch', fetchMock);

	const requestIds = async () => {
		const results = await Promise.all(
			[58, 183, undefined].map((category) => getEvents(from, undefined, 1, undefined, category)),
		);
		return results.map(({ events }) => events[0].id);
	};

	expect(await requestIds()).toEqual([1, 2, 3]);
	expect(await requestIds()).toEqual([1, 2, 3]);
	expect(fetchMock).toHaveBeenCalledTimes(3);
	const urls = fetchMock.mock.calls.map(([url]) => new URL(String(url)));
	expect(urls[0].pathname).toBe('/wp-json/custom/v1/events');
	expect(urls[0].searchParams.get('date_from')).toBe('2026-03-01');
	expect(urls.map(({ searchParams }) => searchParams.get('categories'))).toEqual(['58', '183', null]);
});

it('does not cache failed requests and allows a retry', async () => {
	const fetchMock = vi
		.fn()
		.mockResolvedValueOnce(new Response('error', { status: 500 }))
		.mockResolvedValueOnce(response());
	vi.stubGlobal('fetch', fetchMock);
	await expect(getEvents(from)).rejects.toThrow('HTTP 500');
	await getEvents(from);
	expect(fetchMock).toHaveBeenCalledTimes(2);
});
