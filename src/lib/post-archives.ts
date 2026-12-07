import { error, type LoadEvent } from '@sveltejs/kit';
import { getPosts, PostPageNotFound, type PostFilters, type PostPage } from './post.svelte';

export interface PostArchiveOptions {
	title: string;
	filters: PostFilters;
}

export interface PostArchiveData extends PostPage {
	title: string;
	page: number;
	perPage: number;
}

const POSTS_PER_PAGE = 12;
const PAGE_NOT_FOUND = 'Diese Beitragsseite gibt es nicht.';

export function createPostArchiveLoad({ title, filters }: PostArchiveOptions) {
	return async function load({ url, fetch }: Pick<LoadEvent, 'url' | 'fetch'>): Promise<PostArchiveData> {
		const pageParam = url.searchParams.get('page') ?? '1';
		const page = Number(pageParam);
		if (!/^[1-9]\d*$/.test(pageParam) || !Number.isSafeInteger(page)) {
			error(404, PAGE_NOT_FOUND);
		}

		const result = await getPosts({ ...filters, page, perPage: POSTS_PER_PAGE }, fetch).catch((cause) => {
			if (cause instanceof PostPageNotFound) error(404, PAGE_NOT_FOUND);
			error(502, 'Die Beiträge konnten nicht geladen werden.');
		});
		if (page > 1 && page > result.totalPages) error(404, PAGE_NOT_FOUND);

		return { ...result, title, page, perPage: POSTS_PER_PAGE };
	};
}
