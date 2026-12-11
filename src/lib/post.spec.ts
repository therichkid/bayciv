import { afterEach, expect, it, vi } from 'vitest';
import { load as news } from '../routes/news/+page';
import { getPost, postState } from './post.svelte';

afterEach(() => {
	vi.unstubAllGlobals();
	postState.byQuery = {};
	postState.bySlug = {};
});

it('filters and paginates news and reuses loaded posts for detail lookups', async () => {
	const post = { id: 13, slug: 'beitrag-13' };
	const fetchMock = vi
		.fn<typeof fetch>()
		.mockResolvedValue(Response.json([post], { headers: { 'X-WP-Total': '13', 'X-WP-TotalPages': '2' } }));
	vi.stubGlobal('fetch', fetchMock);

	const event = { url: new URL('https://example.test/news?kategorie=presse&page=2') };
	const data = await news(event);
	const { searchParams } = new URL(String(fetchMock.mock.calls[0][0]));
	expect(searchParams.getAll('categories[]')).toEqual(['31']);
	expect(searchParams.getAll('categories_exclude[]')).toEqual(['100', '146']);
	expect(Object.fromEntries(searchParams)).toMatchObject({ page: '2', per_page: '12', _embed: 'true' });
	expect(data).toMatchObject({ posts: [post], activeCategory: 'presse', page: 2, totalPosts: 13, totalPages: 2 });
	await expect(news(event)).resolves.toEqual(data);
	await expect(getPost(post.slug)).resolves.toEqual(post);
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it.each([
	{ status: 404, response: Response.json({ code: 'rest_post_invalid_page_number' }, { status: 400 }) },
	{ status: 502, response: new Response(null, { status: 500 }) },
])('reports HTTP $status without caching the failed request', async ({ status, response }) => {
	vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response));

	await expect(news({ url: new URL('https://example.test/news?page=5') })).rejects.toMatchObject({ status });
	expect(postState.isLoading).toBe(false);
	expect(postState.byQuery).toEqual({});
});
