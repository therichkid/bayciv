import { createPostArchiveLoad } from '#lib/post-archives.js';
import { POST_CATEGORY } from '#lib/post-categories.js';

export const load = createPostArchiveLoad({
	title: 'Zahlen und Fakten',
	filters: { categories: [POST_CATEGORY.facts] },
});
