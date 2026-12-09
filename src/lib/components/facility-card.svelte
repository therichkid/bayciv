<script lang="ts">
	import TelephoneAnchor from '#lib/components/telephone-anchor.svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import type { WP_REST_API_Facility } from '#lib/models/wordpress.js';
	import { cn } from '#lib/utils.js';
	import { getAddressString } from '#lib/utils/address.js';
	import { decrypt } from '#lib/utils/crypt.js';
	import { decodeHtml } from '#lib/utils/html.js';
	import { Globe, Mail, MapPin, Phone, Printer } from '@lucide/svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		facility: WP_REST_API_Facility;
		onShowOnMap?: () => void;
	}

	let { facility, onShowOnMap, class: className, ...restProps }: Props = $props();
	let { acf } = $derived(facility);
	let title = $derived(decodeHtml(facility.title.rendered));
	let typeLabel = $derived(
		facility._embedded?.['wp:term']?.flat().find((term) => term.taxonomy === 'einrichtungstyp')?.name ?? acf.typ,
	);
	let address = $derived(getAddressString(acf.address, acf.address_name).trim());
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
		{#if typeLabel}
			<Badge variant="secondary">{typeLabel}</Badge>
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
