import { SvelteMap, SvelteURL } from 'svelte/reactivity';
import type { Custom_WP_REST_API_Post, Custom_WP_REST_API_Posts } from './models/wordpress';

export interface PostFilters {
	categories?: readonly number[];
	categoriesExclude?: readonly number[];
}

interface PostQuery extends PostFilters {
	page?: number;
	perPage?: number;
}

export interface PostPage {
	posts: Custom_WP_REST_API_Posts;
	totalPosts: number;
	totalPages: number;
}

export class PostPageNotFound extends Error {}

const POSTS_URL = 'https://admin.bayciv.de/wp-json/wp/v2/posts';
const postsByQuery = new SvelteMap<string, PostPage>();
const postsBySlug = new SvelteMap<string, Custom_WP_REST_API_Post>();

export const getPosts = async (
	{ page = 1, perPage = 10, categories = [], categoriesExclude = [] }: PostQuery = {},
	fetchPosts = fetch,
): Promise<PostPage> => {
	const url = new SvelteURL(POSTS_URL);
	url.searchParams.set('_embed', 'true');
	url.searchParams.set('page', String(page));
	url.searchParams.set('per_page', String(perPage));
	for (const id of categories) url.searchParams.append('categories[]', String(id));
	for (const id of categoriesExclude) url.searchParams.append('categories_exclude[]', String(id));

	const cacheKey = url.href;
	const cached = postsByQuery.get(cacheKey);
	if (cached) return cached;

	const response = await fetchPosts(url);
	if (!response.ok) {
		if (response.status === 400) {
			const body = await response.json().catch(() => null);
			if (body?.code === 'rest_post_invalid_page_number') throw new PostPageNotFound();
		}
		throw new Error(`Beiträge konnten nicht geladen werden (HTTP ${response.status}).`);
	}

	const posts: Custom_WP_REST_API_Posts = await response.json();
	const result = {
		posts,
		totalPosts: Number(response.headers.get('X-WP-Total')),
		totalPages: Number(response.headers.get('X-WP-TotalPages')),
	};
	postsByQuery.set(cacheKey, result);
	for (const post of posts) postsBySlug.set(post.slug, post);
	return result;
};

export const getPost = async (slug: string): Promise<Custom_WP_REST_API_Post | null> => {
	const cache = postsBySlug.get(slug);
	if (cache) return cache;

	const url = new SvelteURL(POSTS_URL);
	url.searchParams.set('slug', slug);
	url.searchParams.set('_embed', 'true');

	const response = await fetch(url);
	const posts: Custom_WP_REST_API_Posts = await response.json();
	const post = posts[0];
	if (post) postsBySlug.set(slug, post);
	return post ?? null;
};
