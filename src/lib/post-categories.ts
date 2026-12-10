export interface PostCategory {
	id: number;
	label: string;
}

export const POST_CATEGORIES = {
	erfahrungen: { id: 29, label: 'Erfahrungen' },
	'nur-shg': { id: 146, label: 'Ausschließlich in SHG anzeigen' },
	'zahlen-fakten': { id: 100, label: 'Zahlen und Fakten' },
} satisfies Record<string, PostCategory>;

export const NEWS_CATEGORIES = {
	bayciv: { id: 44, label: 'BayCIV' },
	netzwerk: { id: 45, label: 'Netzwerk' },
	presse: { id: 31, label: 'Presse' },
	stellungnahmen: { id: 117, label: 'Stellungnahmen' },
	technik: { id: 116, label: 'Technik' },
} satisfies Record<string, PostCategory>;
