import { describe, expect, it, vi } from 'vitest';
import { load as experiences } from '../routes/erfahrungen/+page';
import { load as news } from '../routes/news/+page';
import { load as facts } from '../routes/zahlen-fakten/+page';

const archiveUrl = 'https://example.test';

describe('post archives', () => {
	it.each([
		{ name: 'Zahlen und Fakten', load: facts, categories: ['100'], excluded: [] },
		{ name: 'Erfahrungen', load: experiences, categories: ['29'], excluded: [] },
		{ name: 'Neuigkeiten', load: news, categories: [], excluded: ['100', '146'] },
	])('loads $name with the configured WordPress filters', async ({ load, categories, excluded }) => {
		const fetch = vi.fn<typeof globalThis.fetch>().mockResolvedValue(
			Response.json([{ id: 13, slug: 'beitrag-13' }], {
				headers: { 'X-WP-Total': '13', 'X-WP-TotalPages': '2' },
			}),
		);
		const data = await load({ fetch, url: new URL('/?page=2', archiveUrl) });
		const { searchParams } = new URL(String(fetch.mock.calls[0][0]));

		expect(searchParams.getAll('categories[]')).toEqual(categories);
		expect(searchParams.getAll('categories_exclude[]')).toEqual(excluded);
		expect(Object.fromEntries(searchParams)).toMatchObject({ _embed: 'true', page: '2', per_page: '12' });
		expect(data).toMatchObject({ posts: [{ id: 13 }], page: 2, perPage: 12, totalPosts: 13, totalPages: 2 });
	});

	it('rejects a malformed page number without requesting WordPress', async () => {
		const fetch = vi.fn<typeof globalThis.fetch>();
		await expect(news({ fetch, url: new URL('/?page=0', archiveUrl) })).rejects.toMatchObject({ status: 404 });
		expect(fetch).not.toHaveBeenCalled();
	});

	it.each([
		{ status: 404, response: Response.json({ code: 'rest_post_invalid_page_number' }, { status: 400 }) },
		{ status: 502, response: new Response(null, { status: 500 }) },
	])('reports HTTP $status for the WordPress failure', async ({ status, response }) => {
		const fetch = vi.fn<typeof globalThis.fetch>().mockResolvedValue(response);
		await expect(news({ fetch, url: new URL('/?page=5', archiveUrl) })).rejects.toMatchObject({ status });
	});
});
