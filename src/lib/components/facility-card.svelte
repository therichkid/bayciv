<script lang="ts">
	import TelephoneAnchor from '#lib/components/telephone-anchor.svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import { TAXONOMY_DISPLAY_MAP } from '#lib/constants/taxonomy.js';
	import type { WP_REST_API_Facility } from '#lib/models/wordpress.js';
	import { cn } from '#lib/utils.js';
	import { getAddressString } from '#lib/utils/address.js';
	import { decrypt } from '#lib/utils/crypt.js';
	import { decodeHtml } from '#lib/utils/html.js';
	import { Globe, Mail, MapPin, Navigation, Phone, Printer } from '@lucide/svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		facility: WP_REST_API_Facility & { distanceInMeters?: number };
		onShowOnMap?: () => void;
	}

	let { facility, onShowOnMap, class: className, ...restProps }: Props = $props();
	let { acf } = $derived(facility);
	let title = $derived(decodeHtml(facility.title.rendered));
	let term = $derived(facility._embedded?.['wp:term']?.flat().find((term) => term.taxonomy === 'einrichtungstyp'));
	let termLabel = $derived(term?.name ?? acf.typ);
	let termDisplay = $derived(TAXONOMY_DISPLAY_MAP.einrichtungstyp[term?.slug ?? acf.typ.trim().toLowerCase()]);
	let color = $derived(termDisplay?.color);
	let Icon = $derived(termDisplay?.icon);
	let address = $derived(getAddressString(acf.address, acf.address_name));
</script>

<Card.Root class={cn('py-4', className)} {...restProps}>
	<Card.Header>
		<Card.Title class="text-md font-semibold wrap-anywhere">
			{#if onShowOnMap}
				<Button
					variant="link"
					class="h-auto px-0 text-left font-semibold wrap-anywhere whitespace-normal text-inherit"
					aria-label={`${title} auf der Karte zeigen`}
					onclick={onShowOnMap}
				>
					{title}
				</Button>
			{:else}
				{title}
			{/if}
		</Card.Title>
	</Card.Header>
	<Card.Content class="min-w-0 text-sm wrap-anywhere text-muted-foreground">
		{#if termLabel}
			<Badge
				variant="secondary"
				class={color && `h-auto max-w-full bg-${color}-100 py-1 whitespace-normal text-${color}-950`}
			>
				{#if Icon}
					<Icon />
				{/if}
				{termLabel}
			</Badge>
		{/if}
		{#if facility.distanceInMeters !== undefined}
			<p class="my-3 flex items-center gap-2">
				<Navigation size={22} class="shrink-0" aria-hidden="true" />
				<span>{Math.round(facility.distanceInMeters / 1000)} km entfernt</span>
			</p>
		{/if}
		{#if address}
			<p class="my-3 flex items-center gap-2">
				<MapPin size={22} class="shrink-0" aria-hidden="true" />
				<span>{address}</span>
			</p>
		{/if}
		{#if acf.email}
			{@const email = decrypt(acf.email).trim()}
			<p class="my-3 flex items-center gap-2">
				<Mail size={22} class="shrink-0" aria-hidden="true" />
				<a href={`mailto:${email}`} class="text-primary underline">{email}</a>
			</p>
		{/if}
		{#if acf.phone}
			<p class="my-3 flex items-center gap-2">
				<Phone size={22} class="shrink-0" aria-hidden="true" />
				<TelephoneAnchor phone={acf.phone} class="text-primary" />
			</p>
		{/if}
		{#if acf.fax}
			<p class="my-3 flex items-center gap-2">
				<Printer size={22} class="shrink-0" aria-hidden="true" />
				<span>{acf.fax}</span>
			</p>
		{/if}
		{#if acf.homepage}
			<p class="my-3 flex items-center gap-2">
				<Globe size={22} class="shrink-0" aria-hidden="true" />
				{#if /^https?:\//i.test(acf.homepage) && URL.canParse(acf.homepage)}
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
					<a href={new URL(acf.homepage).href} class="line-clamp-2 text-primary underline">{acf.homepage}</a>
				{:else}
					<span>{acf.homepage}</span>
				{/if}
			</p>
		{/if}
	</Card.Content>
</Card.Root>
