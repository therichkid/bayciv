import { createPostArchiveLoad } from '#lib/post-archives.js';
import { POST_CATEGORY } from '#lib/post-categories.js';

export const load = createPostArchiveLoad({
	title: 'Neuigkeiten',
	filters: { categoriesExclude: [POST_CATEGORY.facts, POST_CATEGORY.shg] },
});
