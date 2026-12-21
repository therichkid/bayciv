<script lang="ts">
	import EventInfo from '#lib/components/event-info.svelte';
	import * as Accordion from '#lib/components/ui/accordion/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import CalendarDay from '#lib/components/ui/calendar/calendar-day.svelte';
	import { Calendar } from '#lib/components/ui/calendar/index.js';
	import { getEvents } from '#lib/event.svelte.js';
	import type { WP_REST_API_Event, WP_REST_API_Events } from '#lib/models/wordpress.js';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { CalendarDate, getLocalTimeZone, today } from '@internationalized/date';
	import { tick } from 'svelte';
	import { toast } from 'svelte-sonner';
	import { SvelteDate, SvelteMap } from 'svelte/reactivity';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let events = $state<WP_REST_API_Events>([]);

	$effect(() => {
		const { initialEvents, totalPages, from, to } = data;
		let cancelled = false;
		events = [...initialEvents];

		const loadRemainingPages = async () => {
			try {
				for (let page = 2; page <= totalPages; page++) {
					const batch = await getEvents(new SvelteDate(from), new SvelteDate(to), page);
					if (cancelled) return;
					events.push(...batch.events);
				}
			} catch (error) {
				if (!cancelled) {
					console.error('Failed to load remaining events:', error);
					toast.error('Weitere Veranstaltungen konnten nicht geladen werden.');
				}
			}
		};

		if (totalPages > 1) void loadRemainingPages();
		return () => {
			cancelled = true;
		};
	});

	let eventsPerDay = $derived.by(() => {
		return events.reduce((map, event) => {
			const date = event.acf.date_from;
			const dayEvents = map.get(date);
			if (!dayEvents) {
				map.set(date, [event]);
			} else if (!dayEvents.some(({ id }) => id === event.id)) {
				dayEvents.push(event);
			}
			return map;
		}, new Map<string, WP_REST_API_Event[]>());
	});

	let selectedDay = $state(today(getLocalTimeZone()));
	let placeholder = $derived(new CalendarDate(data.from.year, data.from.month, 1));

	$effect(() => {
		placeholder = new CalendarDate(data.from.year, data.from.month, 1);
	});

	$effect(() => {
		const { year, month } = placeholder;

		const href = resolve('/events/[[year]]/[[month]]', {
			year: String(year),
			month: String(month).padStart(2, '0'),
		});

		if (window.location.pathname === href) {
			return;
		}

		void goto(href, { replace: true, reset: false }).catch((error) => {
			console.error('Failed to navigate to calendar month:', error);
			toast.error('Der ausgewählte Monat konnte nicht geladen werden.');
		});
	});

	let timeline = $state<HTMLDivElement>();
	const timelineDayElements = new SvelteMap<string, HTMLLIElement>();

	$effect(() => {
		const day = selectedDay?.toString();
		const list = timeline;
		if (!day || !list || day < data.from.toString() || day > data.to.toString()) return;

		const nextDay = [...eventsPerDay.keys()].sort().find((eventDay) => eventDay >= day);
		const element = nextDay && timelineDayElements.get(nextDay);
		if (!element) return;

		const frame = requestAnimationFrame(() => list.scrollTo({ top: element.offsetTop - 12 }));
		return () => cancelAnimationFrame(frame);
	});

	let expandedEventId = $state<string | undefined>(undefined);

	$effect(() => {
		const match = /^#event-(\d+)$/.exec(page.url.hash);
		if (!match) return;
		const event = events.find((event) => String(event.id) === match[1]);
		if (!event) return;
		const [year, month, day] = event.acf.date_from.split('-').map(Number);
		selectedDay = new CalendarDate(year, month, day);

		let cancelled = false;
		void tick().then(() => {
			if (!cancelled) expandedEventId = match[1];
		});

		return () => {
			cancelled = true;
		};
	});
</script>

<div class="flex min-w-0 flex-1 flex-col gap-4 sm:flex-row lg:gap-6">
	<div class="shrink-0 self-center sm:self-start">
		<Calendar
			type="single"
			bind:value={selectedDay}
			bind:placeholder
			class="rounded-lg border [--cell-size:--spacing(11)] md:[--cell-size:--spacing(13)] lg:[--cell-size:--spacing(15)]"
			captionLayout="label"
			locale="de"
		>
			{#snippet day({ day, outsideMonth })}
				{const count = $derived(eventsPerDay.get(day.toString())?.length ?? 0)}
				<CalendarDay
					class="justify-start gap-1 p-1 data-selected:bg-primary/10! data-selected:text-primary! data-selected:ring-2 data-selected:ring-primary lg:h-(--cell-size) lg:gap-2"
				>
					{day.day}
					{#if count && !outsideMonth}
						<Badge class="bg-primary/20 p-1 text-[10px]! text-primary">
							{count}
							<span class="sr-only lg:not-sr-only">{count === 1 ? 'Termin' : 'Termine'}</span>
						</Badge>
					{/if}
				</CalendarDay>
			{/snippet}
		</Calendar>
	</div>

	<aside class="flex min-h-0 min-w-0 flex-1 flex-col">
		<div class="shrink-0 border-b pb-3 lg:py-5">
			<h1 id="event-list-heading" class="mb-2 text-lg font-semibold">Veranstaltungen</h1>
			<p class="text-xs text-muted-foreground">
				{events.length} Veranstaltungen im {new Date(data.from.year, data.from.month - 1, 1).toLocaleString('de', {
					month: 'long',
					year: 'numeric',
				})}.
			</p>
		</div>

		<div
			bind:this={timeline}
			aria-labelledby="event-list-heading"
			role="region"
			class="relative min-h-0 flex-1 overflow-y-auto overscroll-y-contain py-3"
		>
			<ol class="space-y-10">
				{#each eventsPerDay.entries() as [day, events] (day)}
					<li bind:this={() => timelineDayElements.get(day), (v) => timelineDayElements.set(day, v)}>
						<div class="flex items-center justify-between">
							<div>
								<span class="text-3xl font-bold tracking-tight text-primary">
									{new Date(day).getDate()}.
								</span>
								<span class=" text-xl font-bold tracking-tight text-primary">
									{new Date(day).toLocaleString(undefined, { month: 'short' })}
								</span>
							</div>
							<div class="text-xs text-muted-foreground">
								{events.length} Veranstaltung{events.length === 1 ? '' : 'en'}
							</div>
						</div>

						<div class="mt-3 space-y-3">
							<Accordion.Root type="single" class="w-full space-y-2" bind:value={expandedEventId}>
								{#each events as event (event.id)}
									<Accordion.Item
										value={String(event.id)}
										class={[
											'rounded-md border px-3 transition-colors hover:bg-muted/50',
											expandedEventId === String(event.id) && 'border-l-4 border-l-primary bg-muted/50',
										]}
									>
										<Accordion.Trigger class="hover:no-underline">
											<div>
												<p class="text-sm font-medium">
													{@html event.title.rendered}
												</p>
												<EventInfo {event} />
											</div>
										</Accordion.Trigger>
										<Accordion.Content>
											<div class="wordpress-post-content prose-md prose-a:text-primary prose-a:hover:underline">
												{@html event.content.rendered}
											</div>
										</Accordion.Content>
									</Accordion.Item>
								{/each}
							</Accordion.Root>
						</div>
					</li>
				{/each}
			</ol>
		</div>
	</aside>
</div>
