import { afterEach, expect, it, vi } from 'vitest';
import { formState, getForm } from './form.svelte';

const form = { id: 1, title: 'Kontakt', elements: [] };

afterEach(() => {
	vi.unstubAllGlobals();
	formState.byId = {};
});

it('caches a successfully loaded form', async () => {
	const fetch = vi.fn().mockResolvedValue(Response.json(form));
	vi.stubGlobal('fetch', fetch);

	await expect(getForm(form.id)).resolves.toEqual(form);
	await expect(getForm(form.id)).resolves.toEqual(form);
	expect(fetch).toHaveBeenCalledTimes(1);
});

it.each([
	{ response: new Response(null, { status: 500 }), message: 'HTTP 500' },
	{ response: Response.json({ code: 'invalid_form' }), message: 'Ungültige Formulardaten' },
])('does not cache failed form requests ($message)', async ({ response, message }) => {
	const fetch = vi.fn().mockResolvedValueOnce(response).mockResolvedValueOnce(Response.json(form));
	vi.stubGlobal('fetch', fetch);

	await expect(getForm(form.id)).rejects.toThrow(message);
	expect(formState.byId[form.id]).toBeUndefined();
	await expect(getForm(form.id)).resolves.toEqual(form);
});
