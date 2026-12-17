<script lang="ts">
	import BackButton from '#lib/components/back-button.svelte';
	import EventList from '#lib/components/event-list.svelte';
	import PostList from '#lib/components/post-list.svelte';
	import ShgFeatureBadge from '#lib/components/shg-feature-badge.svelte';
	import TelephoneAnchor from '#lib/components/telephone-anchor.svelte';
	import { getAddressString } from '#lib/utils/address.js';
	import { decrypt } from '#lib/utils/crypt.js';
	import { decodeHtml } from '#lib/utils/html.js';
	import { getEmbeddedTaxonomyTerms } from '#lib/utils/taxonomy.js';
	import { Camera, Globe, Mail, Mailbox, MapPin, Phone, Printer, Smartphone, UserRound, Users } from '@lucide/svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let { shg, posts, events } = $derived(data);
	let { acf } = $derived(shg);
	let title = $derived(decodeHtml(shg.title.rendered));
	let logo = $derived(shg._embedded?.['wp:featuredmedia']?.[0]);
	let terms = $derived(getEmbeddedTaxonomyTerms(shg._embedded, 'gruppenmerkmal'));
	let email = $derived(acf.email ? decrypt(acf.email).trim() : '');
	let meetingPlaces = $derived(
		[
			getAddressString(acf.address, acf.address_name),
			...(acf.other_addresses || []).map(({ address, address_name }) => getAddressString(address, address_name)),
		].filter(Boolean),
	);

	const webLink = (value: string) => {
		if (!value?.trim()) return;
		const url = URL.parse(/^[a-z][\w+.-]*:/i.test(value.trim()) ? value : `https://${value.trim()}`);
		return url && (url.protocol === 'https:' || url.protocol === 'http:') ? url.href : undefined;
	};

	let contacts = $derived(
		[
			{ icon: UserRound, label: 'Ansprechperson', value: acf.postal_name },
			{ icon: Mail, label: 'E-Mail', value: email, href: `mailto:${email}` },
			{ icon: Phone, label: 'Telefon', value: acf.phone, phone: true },
			{ icon: Smartphone, label: 'Mobil', value: acf.mobile, phone: true },
			{ icon: Printer, label: 'Fax', value: acf.fax },
			{ icon: Mailbox, label: 'Postanschrift', value: getAddressString(acf.postal_address) },
			{ icon: Globe, label: 'Website', value: acf.homepage, href: webLink(acf.homepage) },
			{ icon: Camera, label: 'Instagram', value: acf.instagram, href: webLink(acf.instagram) },
			{ icon: Users, label: 'Facebook', value: acf.facebook, href: webLink(acf.facebook) },
		].filter(({ value }) => value?.trim()),
	);
</script>

<svelte:head>
	<title>{title} - Selbsthilfegruppen - BayCIV</title>
</svelte:head>

<article class="mx-auto w-full max-w-6xl min-w-0 space-y-8">
	<header class="flex flex-col items-start gap-6 md:flex-row">
		{#if logo?.source_url}
			<img
				src={logo.media_details?.sizes?.medium?.source_url || logo.source_url}
				alt={logo.alt_text || `Logo der Selbsthilfegruppe ${title}`}
				class="size-40 shrink-0 rounded-lg object-contain sm:size-48"
			/>
		{/if}
		<div class="w-full min-w-0 flex-1 space-y-4">
			<h1 class="text-3xl font-semibold wrap-anywhere">{title}</h1>
			{#if terms.length}
				<div class="flex flex-wrap gap-2">
					{#each terms as term (term.id)}
						<ShgFeatureBadge {term} />
					{/each}
				</div>
			{/if}

			{#if meetingPlaces.length || contacts.length}
				<div class="flex flex-col gap-4 md:flex-row">
					{#if meetingPlaces.length}
						<section class="min-w-0 flex-1 space-y-2">
							<h2 class="text-xl font-semibold">{meetingPlaces.length === 1 ? 'Treffpunkt' : 'Treffpunkte'}</h2>
							<ul class="space-y-3">
								{#each meetingPlaces as place, i (i)}
									<li class="flex items-start gap-3 wrap-anywhere">
										<MapPin class="mt-0.5 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
										{place}
									</li>
								{/each}
							</ul>
						</section>
					{/if}
					{#if contacts.length}
						<section class="min-w-0 flex-1 space-y-2">
							<h2 class="text-xl font-semibold">Kontakt</h2>
							<dl class="space-y-3">
								{#each contacts as contact (contact)}
									<div class="flex items-start gap-3">
										<dt class="shrink-0" title={contact.label}>
											<contact.icon class="mt-0.5 size-5 text-muted-foreground" aria-hidden="true" />
											<span class="sr-only">{contact.label}</span>
										</dt>
										<dd class="wrap-anywhere">
											{#if contact.phone}
												<TelephoneAnchor phone={contact.value} class="text-primary" />
											{:else if contact.href}
												<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
												<a href={contact.href} class="text-primary underline">{contact.value}</a>
											{:else}
												{contact.value}
											{/if}
										</dd>
									</div>
								{/each}
							</dl>
						</section>
					{/if}
				</div>
			{/if}
		</div>
	</header>

	{#if shg.content.rendered}
		<div class="wordpress-post-content prose flow-root max-w-3xl prose-a:text-primary">
			{@html shg.content.rendered}
		</div>
	{/if}

	{#if posts.length}
		<section class="space-y-4" aria-labelledby="shg-news">
			<h2 id="shg-news" class="text-2xl font-semibold">Neuigkeiten</h2>
			<PostList {posts} class="xl:grid-cols-4" />
		</section>
	{/if}

	{#if events.length}
		<section class="space-y-4" aria-labelledby="shg-events">
			<h2 id="shg-events" class="text-xl font-semibold">Kommende Veranstaltungen</h2>
			<EventList {events} />
		</section>
	{/if}

	<BackButton />
</article>
