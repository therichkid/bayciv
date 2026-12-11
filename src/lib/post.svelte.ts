import { SvelteURL, SvelteURLSearchParams } from 'svelte/reactivity';
import type { Custom_WP_REST_API_Post, Custom_WP_REST_API_Posts } from './models/wordpress';

export interface PostFilters {
	categories?: readonly number[];
	categoriesExclude?: readonly number[];
}

interface PostQuery extends PostFilters {
	page?: number;
	perPage?: number;
	include?: readonly number[];
}

export interface PostPage {
	posts: Custom_WP_REST_API_Posts;
	totalPosts: number;
	totalPages: number;
}

export class PostPageNotFound extends Error {}

const POSTS_URL = 'https://admin.bayciv.de/wp-json/wp/v2/posts';

export const postState = $state<{
	byQuery: Record<string, PostPage>;
	bySlug: Record<string, Custom_WP_REST_API_Post>;
	isLoading: boolean;
}>({
	byQuery: {},
	bySlug: {},
	isLoading: false,
});

let pendingRequests = 0;

export const getPosts = async ({
	page = 1,
	perPage = 10,
	include = [],
	categories = [],
	categoriesExclude = [],
}: PostQuery = {}): Promise<PostPage> => {
	const url = new SvelteURL(POSTS_URL);
	const params = new SvelteURLSearchParams({
		_embed: 'true',
		page: page.toString(),
		per_page: perPage.toString(),
	});
	if (include.length > 0) params.set('include', include.join(','));
	for (const id of categories) params.append('categories[]', String(id));
	for (const id of categoriesExclude) params.append('categories_exclude[]', String(id));
	url.search = params.toString();

	const cacheKey = url.href;
	if (postState.byQuery[cacheKey]) {
		return postState.byQuery[cacheKey];
	}

	pendingRequests += 1;
	postState.isLoading = true;

	try {
		const response = await fetch(url);
		if (!response.ok) {
			const message = `Beiträge konnten nicht geladen werden (Seite ${page}, HTTP ${response.status}).`;
			if (response.status === 400) {
				const body = await response.json().catch(() => null);
				if (body?.code === 'rest_post_invalid_page_number') throw new PostPageNotFound(message);
			}
			throw new Error(message);
		}

		const posts: Custom_WP_REST_API_Posts = await response.json();
		const result = {
			posts,
			totalPosts: Number(response.headers.get('X-WP-Total')),
			totalPages: Number(response.headers.get('X-WP-TotalPages')),
		};
		postState.byQuery[cacheKey] = result;
		for (const post of posts) postState.bySlug[post.slug] = post;
		return result;
	} finally {
		pendingRequests -= 1;
		postState.isLoading = pendingRequests > 0;
	}
};

export const getPost = async (slug: string): Promise<Custom_WP_REST_API_Post | null> => {
	if (Object.hasOwn(postState.bySlug, slug)) {
		return postState.bySlug[slug];
	}

	const url = new SvelteURL(POSTS_URL);
	const params = new SvelteURLSearchParams({
		slug,
		_embed: 'true',
	});
	url.search = params.toString();

	pendingRequests += 1;
	postState.isLoading = true;

	try {
		const response = await fetch(url);
		if (!response.ok) {
			throw new Error(`Beitrag konnte nicht geladen werden (HTTP ${response.status}).`);
		}
		const posts: Custom_WP_REST_API_Posts = await response.json();
		const post = posts[0] ?? null;
		if (post) {
			postState.bySlug[slug] = post;
		}
		return post;
	} finally {
		pendingRequests -= 1;
		postState.isLoading = pendingRequests > 0;
	}
};
