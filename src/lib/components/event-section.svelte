<script lang="ts">
	import { getEvents } from '#lib/event.svelte.js';
	import type { WP_REST_API_Event } from '#lib/models/wordpress.js';
	import { resolve } from '$app/paths';
	import { ArrowRight } from '@lucide/svelte';
	import { onMount } from 'svelte';
	import { SvelteDate } from 'svelte/reactivity';
	import EventCarousel from './event-carousel.svelte';
	import EventList from './event-list.svelte';
	import LoadError from './load-error.svelte';
	import LoadingStatus from './loading-status.svelte';
	import EventCardSkeleton from './skeletons/event-card-skeleton.svelte';
	import EventListSkeleton from './skeletons/event-list-skeleton.svelte';

	type EventState = { status: 'loading' | 'error' } | { status: 'success'; events: WP_REST_API_Event[] };

	let lists = $state<{ main: EventState; upcoming: EventState }>({
		main: { status: 'loading' },
		upcoming: { status: 'loading' },
	});
	let loading = $derived(lists.main.status === 'loading' || lists.upcoming.status === 'loading');
	let mounted = false;

	async function loadEvents(list: keyof typeof lists) {
		lists[list] = { status: 'loading' };
		try {
			const { events } = await getEvents(new SvelteDate(), undefined, 1, list === 'main');
			if (mounted) lists[list] = { status: 'success', events };
		} catch {
			if (mounted) lists[list] = { status: 'error' };
		}
	}

	onMount(() => {
		mounted = true;
		void loadEvents('main');
		void loadEvents('upcoming');
		return () => {
			mounted = false;
		};
	});
</script>

<LoadingStatus {loading} message="Veranstaltungen werden geladen..." />

<section aria-labelledby="main-events-heading" aria-busy={lists.main.status === 'loading'} class="mb-10">
	<h3 id="main-events-heading" class="mb-4 text-xl font-semibold">Hauptveranstaltungen</h3>
	{#if lists.main.status === 'loading'}
		<div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
			{#each ['', 'hidden sm:block', 'hidden lg:block', 'hidden xl:block'] as visibility, i (i)}
				<div class={visibility}><EventCardSkeleton /></div>
			{/each}
		</div>
	{:else if lists.main.status === 'success' && lists.main.events.length > 0}
		<EventCarousel events={lists.main.events} />
	{:else if lists.main.status === 'success'}
		<p class="text-sm text-muted-foreground">Derzeit sind keine Hauptveranstaltungen angekündigt.</p>
	{:else}
		<LoadError message="Die Hauptveranstaltungen konnten nicht geladen werden." onretry={() => loadEvents('main')} />
	{/if}
</section>

<section aria-labelledby="upcoming-events-heading" aria-busy={lists.upcoming.status === 'loading'}>
	<div class="mb-4 flex flex-wrap items-baseline justify-between gap-2">
		<h3 id="upcoming-events-heading" class="text-xl font-semibold">Kommende Veranstaltungen</h3>
		<a
			href={resolve('/events/[[year]]/[[month]]', {})}
			class="inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap text-primary hover:underline"
		>
			Alle Veranstaltungen
			<ArrowRight size={16} class="shrink-0" aria-hidden="true" />
		</a>
	</div>

	{#if lists.upcoming.status === 'loading'}
		<EventListSkeleton />
	{:else if lists.upcoming.status === 'success' && lists.upcoming.events.length > 0}
		<EventList events={lists.upcoming.events.slice(0, 6)} />
	{:else if lists.upcoming.status === 'success'}
		<p class="text-sm text-muted-foreground">Derzeit sind keine weiteren Veranstaltungen angekündigt.</p>
	{:else}
		<LoadError
			message="Die kommenden Veranstaltungen konnten nicht geladen werden."
			onretry={() => loadEvents('upcoming')}
		/>
	{/if}
</section>
