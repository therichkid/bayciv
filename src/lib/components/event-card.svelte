<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import type { WP_REST_API_Event } from '#lib/models/wordpress.js';
	import { getAddressString } from '#lib/utils/address.js';
	import { getImageSrcset } from '#lib/utils/image.js';
	import { getGroupNames } from '#lib/utils/shg.js';
	import { resolve } from '$app/paths';
	import { ArrowRight, Clock, MapPin, Users } from '@lucide/svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	interface Props extends HTMLAnchorAttributes {
		event: WP_REST_API_Event;
	}

	let { event }: Props = $props();
	let groupNames = $derived(getGroupNames(event._embedded?.['wp:term']));
	let featuredMedia = $derived(event._embedded?.['wp:featuredmedia']?.[0]);
	let date = $derived(new Date(`${event.acf.date_from}T00:00:00`));
	let address = $derived(getAddressString(event.acf.address, event.acf.address_name));
</script>

<a
	href="{resolve('/events/[[year]]/[[month]]', {
		year: event.acf.date_from.slice(0, 4),
		month: event.acf.date_from.slice(5, 7),
	})}#event-{event.id}"
>
	<Card.Root class="h-full p-0 transition duration-300 hover:scale-[1.02] hover:shadow-lg">
		<div class="relative h-40 w-full overflow-hidden rounded-t-lg bg-primary">
			{#if featuredMedia?.source_url}
				<img
					src={featuredMedia.media_details?.sizes?.medium?.source_url || featuredMedia.source_url}
					srcset={getImageSrcset(featuredMedia)}
					alt={featuredMedia.alt_text || ''}
					class="h-full w-full object-cover"
				/>
			{/if}
			<div class="pointer-events-none absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-transparent"></div>

			<div class="absolute top-5 left-5 z-10">
				<p class="text-5xl font-bold tracking-tight text-secondary">{date.getDate()}.</p>
				<p class=" text-2xl font-bold tracking-tight text-secondary">
					{date.toLocaleString('de-DE', { month: 'short' })}
				</p>
				{#if date.getFullYear() !== new Date().getFullYear()}
					<p class=" text-lg font-semibold tracking-tight text-secondary">
						{date.getFullYear()}
					</p>
				{/if}
			</div>
		</div>

		<Card.Header>
			<Card.Title title={event.title.rendered} class="line-clamp-2 text-lg font-semibold">
				{@html event.title.rendered}
			</Card.Title>
		</Card.Header>

		<Card.Content class="text-sm text-muted-foreground">
			{#if groupNames.length > 0}
				<p class="my-3 flex items-center gap-2">
					<Users size={22} class="shrink-0" />
					<span>{groupNames.join(', ')}</span>
				</p>
			{/if}
			{#if event.acf.time_from}
				<p class="my-3 flex items-center gap-2">
					<Clock size={22} class="shrink-0" />
					<span>{event.acf.time_from}{event.acf.time_to ? ` - ${event.acf.time_to}` : ''} Uhr</span>
				</p>
			{/if}
			{#if address}
				<p class="my-3 flex items-center gap-2">
					<MapPin size={24} class="shrink-0" />
					<span>{address}</span>
				</p>
			{/if}
		</Card.Content>

		<Card.Footer class="mt-auto p-4">
			<span class="ml-auto inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap text-primary">
				Mehr Infos
				<ArrowRight size={16} class="shrink-0" aria-hidden="true" />
			</span>
		</Card.Footer>
	</Card.Root>
</a>
