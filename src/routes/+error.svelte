<script lang="ts">
	import LoadError from '#lib/components/load-error.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { ChevronLeft } from '@lucide/svelte';

	let title = $derived(page.status === 404 ? 'Seite nicht gefunden' : 'Die Seite konnte nicht geladen werden');
	let message = $derived(
		page.status === 404
			? 'Die angeforderte Seite existiert nicht oder wurde verschoben.'
			: 'Bitte lade die Seite erneut oder versuche es später noch einmal.',
	);
</script>

<svelte:head>
	<title>{title} - BayCIV</title>
</svelte:head>

<section class="w-full max-w-3xl space-y-4 py-8 sm:py-12" aria-labelledby="error-heading" lang="de">
	<p class="text-sm font-medium text-muted-foreground">Fehler {page.status}</p>
	<h1 id="error-heading" class="text-2xl font-semibold sm:text-3xl">{title}</h1>

	{#if page.status === 404}
		<p class="text-sm text-muted-foreground" role="alert">{message}</p>
		<Button href={resolve('/')} variant="outline">
			<ChevronLeft aria-hidden="true" />
			Zur Startseite
		</Button>
	{:else}
		<LoadError {message} retryLabel="Seite neu laden" onretry={() => window.location.reload()} />
	{/if}
</section>
