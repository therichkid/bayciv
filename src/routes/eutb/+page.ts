import { getEvents } from '#lib/event.svelte.js';
import { getPage } from '#lib/page.svelte.ts';
import { getPosts } from '#lib/post.svelte.js';
import { error } from '@sveltejs/kit';
import { SvelteDate } from 'svelte/reactivity';
import type { PageLoad } from './$types';

const EUTB_CATEGORY_ID = 139;

export const load: PageLoad = async () => {
	const eutb = await getPage('eutb');
	if (!eutb) error(404, 'Diese Seite gibt es nicht.');

	const from = new SvelteDate();
	const [{ posts }, { events }] = await Promise.all([
		getPosts({ categories: [EUTB_CATEGORY_ID], perPage: 8 }),
		getEvents(from, undefined, 1, undefined, EUTB_CATEGORY_ID),
	]).catch(() => error(502, 'Neuigkeiten oder Veranstaltungen der EUTB konnten nicht geladen werden.'));
	return { eutb, posts, events: events.slice(0, 6) };
};
