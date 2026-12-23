import { SvelteURL, SvelteURLSearchParams } from 'svelte/reactivity';
import type {
	Custom_WP_REST_API_Post,
	WP_REST_API_Magazine,
	WP_REST_API_Magazine_TOC,
	WP_REST_API_Magazines,
} from './models/wordpress';
import { getPosts } from './post.svelte';

const MAGAZINES_URL = 'https://admin.bayciv.de/wp-json/wp/v2/magazin';
const MAGAZINE_TOC_URL = 'https://admin.bayciv.de/wp-json/custom/v1/magazin/toc';
const PER_PAGE = 100;

export const magazineState = $state<{
	magazines: WP_REST_API_Magazines;
	toc: WP_REST_API_Magazine_TOC | null;
	bySlug: Record<string, WP_REST_API_Magazine>;
	isLoading: boolean;
}>({
	magazines: [],
	toc: null,
	bySlug: {},
	isLoading: false,
});

export const getMagazines = async (): Promise<WP_REST_API_Magazines> => {
	if (magazineState.magazines.length) {
		return magazineState.magazines;
	}

	magazineState.isLoading = true;

	const url = new SvelteURL(MAGAZINES_URL);
	const params = new SvelteURLSearchParams({
		per_page: PER_PAGE.toString(),
		_embed: 'true',
	});
	url.search = params.toString();

	try {
		const magazines: WP_REST_API_Magazines = [];
		let totalPages = 1;
		for (let page = 1; page <= totalPages; page++) {
			url.searchParams.set('page', page.toString());
			const response = await fetch(url);
			if (!response.ok) {
				throw new Error(`Magazinausgaben konnten nicht geladen werden (Seite ${page}, HTTP ${response.status}).`);
			}
			if (page === 1) {
				totalPages = Number(response.headers.get('X-WP-TotalPages')) || 1;
			}
			magazines.push(...(await response.json()));
		}

		magazineState.magazines = magazines;
		return magazines;
	} finally {
		magazineState.isLoading = false;
	}
};

export const getMagazineToc = async (): Promise<WP_REST_API_Magazine_TOC | null> => {
	if (magazineState.toc) {
		return magazineState.toc;
	}

	magazineState.isLoading = true;

	const url = new SvelteURL(MAGAZINE_TOC_URL);

	try {
		const response = await fetch(url);
		if (!response.ok) {
			throw new Error(`Magazin-Inhaltsverzeichnis konnte nicht geladen werden (HTTP ${response.status}).`);
		}
		const toc: WP_REST_API_Magazine_TOC | null = await response.json();
		magazineState.toc = toc;
		return toc;
	} finally {
		magazineState.isLoading = false;
	}
};

export const getMagazine = async (slug: string): Promise<WP_REST_API_Magazine | null> => {
	if (magazineState.bySlug[slug]) {
		return magazineState.bySlug[slug];
	}

	const found = magazineState.magazines.find((magazine) => magazine.slug === slug);
	if (found) {
		magazineState.bySlug[slug] = found;
		return found;
	}

	magazineState.isLoading = true;

	const url = new SvelteURL(MAGAZINES_URL);
	const params = new SvelteURLSearchParams({
		slug,
		_embed: 'true',
	});
	url.search = params.toString();

	try {
		const response = await fetch(url);
		if (!response.ok) {
			throw new Error(`Magazinausgabe konnte nicht geladen werden (HTTP ${response.status}).`);
		}
		const magazines: WP_REST_API_Magazines = await response.json();
		const magazine = magazines[0] ?? null;
		if (magazine) {
			magazineState.bySlug[slug] = magazine;
		}
		return magazine;
	} finally {
		magazineState.isLoading = false;
	}
};

export async function getMagazineArticles(ids: number[]): Promise<Custom_WP_REST_API_Post[]> {
	if (ids.length === 0) return [];

	const articles: Custom_WP_REST_API_Post[] = [];
	for (let start = 0; start < ids.length; start += PER_PAGE) {
		const include = ids.slice(start, start + PER_PAGE);
		const { posts } = await getPosts({ include, perPage: include.length });
		for (const id of include) {
			const article = posts.find((post) => post.id === id);
			if (article) {
				articles.push(article);
			}
		}
	}
	return articles;
}
