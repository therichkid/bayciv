import type { WP_REST_API_Form } from '#lib/models/wordpress.js';
import { SvelteURL } from 'svelte/reactivity';

export const formState = $state<{
	byId: Record<string, WP_REST_API_Form>;
}>({
	byId: {},
});

export const getForm = async (id: number): Promise<WP_REST_API_Form> => {
	if (formState.byId[id]) {
		return formState.byId[id];
	}

	const url = new SvelteURL(`https://admin.bayciv.de/wp-json/custom/v1/forms/${id}`);

	const response = await fetch(url);
	if (!response.ok) throw new Error(`Formular konnte nicht geladen werden (HTTP ${response.status}).`);

	const data: WP_REST_API_Form = await response.json();
	if (!Array.isArray(data?.elements)) throw new Error('Ungültige Formulardaten.');
	formState.byId[id] = data;

	return data;
};
