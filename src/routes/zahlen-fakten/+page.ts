import { createPostArchiveLoad } from '#lib/post-archives.js';
import { POST_CATEGORIES } from '#lib/post-categories.js';

export const load = createPostArchiveLoad({
	title: 'Zahlen und Fakten',
	filters: { categories: [POST_CATEGORIES['zahlen-fakten'].id] },
});
