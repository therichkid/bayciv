import { createPostArchiveLoad } from '#lib/post-archives.js';
import { NEWS_CATEGORIES, POST_CATEGORIES } from '#lib/post-categories.js';
import { error, type LoadEvent } from '@sveltejs/kit';

export async function load(event: Pick<LoadEvent, 'url' | 'fetch'>) {
	const slug = event.url.searchParams.get('kategorie');
	const category = Object.entries(NEWS_CATEGORIES).find(([key]) => key === slug)?.[1];
	if (slug !== null && !category) error(404, 'Diese News-Kategorie gibt es nicht.');

	const loadArchive = createPostArchiveLoad({
		title: 'Neuigkeiten',
		filters: {
			categories: category ? [category.id] : undefined,
			categoriesExclude: [POST_CATEGORIES['zahlen-fakten'].id, POST_CATEGORIES['nur-shg'].id],
		},
	});

	return { ...(await loadArchive(event)), activeCategory: slug };
}
