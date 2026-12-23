<script lang="ts">
	import EventInfo from '#lib/components/event-info.svelte';
	import * as Accordion from '#lib/components/ui/accordion/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import CalendarDay from '#lib/components/ui/calendar/calendar-day.svelte';
	import { Calendar } from '#lib/components/ui/calendar/index.js';
	import { getEvents } from '#lib/event.svelte.js';
	import type { WP_REST_API_Events } from '#lib/models/wordpress.js';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { getLocalTimeZone, isSameMonth, parseDate, today, type DateValue } from '@internationalized/date';
	import { toast } from 'svelte-sonner';
	import { SvelteDate } from 'svelte/reactivity';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let monthEvents = $state<WP_REST_API_Events>([]);
	let selectedDate = $state<DateValue>(today(getLocalTimeZone()));
	let scrollTargetDate = $state<DateValue>();
	let expandedEventId = $state<string>();
	let displayedMonth = $derived<DateValue>(data.from);
	let monthLabel = $derived(
		data.from.toDate(getLocalTimeZone()).toLocaleDateString('de-DE', { month: 'long', year: 'numeric' }),
	);
	let eventsByDate = $derived.by(() => {
		return monthEvents.reduce((groups, event) => {
			const date = event.acf.date_from;
			const dayEvents = groups.get(date);
			if (!dayEvents) {
				groups.set(date, [event]);
			} else if (!dayEvents.some(({ id }) => id === event.id)) {
				dayEvents.push(event);
			}
			return groups;
		}, new Map<string, WP_REST_API_Events>());
	});

	function selectDate(date: DateValue | undefined) {
		const nextDate = date ?? selectedDate;
		selectedDate = nextDate;
		scrollTargetDate = nextDate.copy();
	}

	$effect(() => {
		const { initialEvents, totalPages, from, to } = data;
		let cancelled = false;
		monthEvents = [...initialEvents];

		const loadRemainingPages = async () => {
			for (let pageNumber = 2; pageNumber <= totalPages; pageNumber++) {
				const { events } = await getEvents(new SvelteDate(from), new SvelteDate(to), pageNumber);
				if (cancelled) return;
				monthEvents.push(...events);
			}
		};

		loadRemainingPages().catch((error) => {
			if (cancelled) return;
			console.error('Failed to load remaining events:', error);
			toast.error('Weitere Veranstaltungen konnten nicht geladen werden.');
		});

		return () => {
			cancelled = true;
		};
	});

	$effect(() => {
		displayedMonth = data.from;
	});

	$effect(() => {
		const href = resolve('/events/[[year]]/[[month]]', {
			year: String(displayedMonth.year),
			month: String(displayedMonth.month).padStart(2, '0'),
		});
		if (window.location.pathname === href) return;

		goto(href, { replace: true, reset: false }).catch((error) => {
			console.error('Failed to navigate to calendar month:', error);
			toast.error('Der ausgewählte Monat konnte nicht geladen werden.');
		});
	});

	$effect(() => {
		const linkedEventId = /^#event-(\d+)$/.exec(page.url.hash)?.[1];
		const linkedEvent = monthEvents.find(({ id }) => String(id) === linkedEventId);
		if (!linkedEvent) return;

		selectDate(parseDate(linkedEvent.acf.date_from));
		expandedEventId = linkedEventId;
	});

	$effect(() => {
		if (!scrollTargetDate || !isSameMonth(scrollTargetDate, data.from)) return;

		const targetDate = scrollTargetDate.toString();
		const nextEventDate = [...eventsByDate.keys()].find((date) => date >= targetDate);
		if (!nextEventDate) return;

		const frame = requestAnimationFrame(() => document.getElementById(`date-${nextEventDate}`)?.scrollIntoView());
		return () => cancelAnimationFrame(frame);
	});
</script>

<div class="flex min-w-0 flex-1 flex-col gap-4 sm:flex-row">
	<div class="shrink-0 self-center sm:sticky sm:top-20 sm:self-start lg:top-28">
		<Calendar
			type="single"
			bind:value={() => selectedDate, selectDate}
			bind:placeholder={displayedMonth}
			class="rounded-lg border [--cell-size:min(2.75rem,11vw)] md:[--cell-size:--spacing(13)] lg:[--cell-size:--spacing(15)]"
			captionLayout="label"
			locale="de"
		>
			{#snippet day({ day, outsideMonth })}
				{const eventCount = $derived(outsideMonth ? 0 : (eventsByDate.get(day.toString())?.length ?? 0))}
				<CalendarDay
					class="justify-start pt-1 data-selected:bg-primary/10! data-selected:text-primary! data-selected:ring-2 data-selected:ring-primary lg:gap-2"
				>
					{day.day}
					{#if eventCount}
						<Badge class="h-auto bg-primary/20 px-1 py-0 text-[10px]! text-primary">
							{eventCount}
							<span class="sr-only lg:not-sr-only">{eventCount === 1 ? 'Termin' : 'Termine'}</span>
						</Badge>
					{/if}
				</CalendarDay>
			{/snippet}
		</Calendar>
	</div>

	<section aria-labelledby="event-list-heading" class="min-w-0 flex-1">
		<div class="border-b pb-3">
			<h1 id="event-list-heading" class="mb-2 text-lg font-semibold">Veranstaltungen</h1>
			<p class="text-xs text-muted-foreground">{monthEvents.length} Veranstaltungen im {monthLabel}.</p>
		</div>

		<ol class="space-y-10 py-3">
			{#each eventsByDate as [eventDate, dayEvents] (eventDate)}
				{const date = $derived(new Date(`${eventDate}T00:00:00`))}
				<li id="date-{eventDate}" class="scroll-mt-20 lg:scroll-mt-28">
					<div class="flex items-center justify-between">
						<h2 class="font-bold tracking-tight text-primary">
							<span class="text-3xl">{date.getDate()}.</span>
							<span class="text-xl">{date.toLocaleDateString('de-DE', { month: 'short' })}</span>
						</h2>
						<p class="text-xs text-muted-foreground">
							{dayEvents.length} Veranstaltung{dayEvents.length === 1 ? '' : 'en'}
						</p>
					</div>

					<Accordion.Root type="single" class="mt-3 space-y-2" bind:value={expandedEventId}>
						{#each dayEvents as event (event.id)}
							<Accordion.Item
								value={String(event.id)}
								class="rounded-md border px-3 transition-colors hover:bg-muted/50 data-[state=open]:border-l-4 data-[state=open]:border-l-primary data-[state=open]:bg-muted/50"
							>
								<Accordion.Trigger class="hover:no-underline">
									<div>
										<p>{@html event.title.rendered}</p>
										<EventInfo {event} />
									</div>
								</Accordion.Trigger>
								<Accordion.Content class="wordpress-post-content prose-a:text-primary">
									{@html event.content.rendered}
								</Accordion.Content>
							</Accordion.Item>
						{/each}
					</Accordion.Root>
				</li>
			{/each}
		</ol>
	</section>
</div>
