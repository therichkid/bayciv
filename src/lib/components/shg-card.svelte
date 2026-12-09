<script lang="ts">
	import TelephoneAnchor from '#lib/components/telephone-anchor.svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import { TAXONOMY_DISPLAY_MAP } from '#lib/constants/taxonomy.js';
	import type { WP_REST_API_SHG } from '#lib/models/wordpress.js';
	import { getAddressString } from '#lib/utils/address.js';
	import { decrypt } from '#lib/utils/crypt.js';
	import { getRandomTailwindColor } from '#lib/utils/random.js';
	import { getEmbeddedTaxonomyTerms } from '#lib/utils/taxonomy.js';
	import { resolve } from '$app/paths';
	import { ArrowRight, Mail, MapPin, Navigation, Phone } from '@lucide/svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		shg: WP_REST_API_SHG & { distanceInMeters?: number };
	}

	let { shg, ...restProps }: Props = $props();

	let featuredMedia = $derived(shg._embedded?.['wp:featuredmedia']?.[0]);
	let terms = $derived(getEmbeddedTaxonomyTerms(shg._embedded, 'gruppenmerkmal'));

	let imageObjectFitClass = $derived.by(() => {
		if (!featuredMedia?.media_details) {
			return 'object-cover';
		}

		const width = featuredMedia.media_details.width;
		const height = featuredMedia.media_details.height;
		const ratio = width / height;

		if (0.85 <= ratio && ratio <= 1.15) {
			return 'object-cover';
		} else {
			return 'object-contain';
		}
	});
</script>

<Card.Root class="h-full max-h-128 py-4 transition duration-300 hover:scale-[1.02] hover:shadow-lg" {...restProps}>
	<Card.Header>
		<Card.Title title={shg.title.rendered} class="text-md line-clamp-2 font-semibold">
			{@html shg.title.rendered}
		</Card.Title>
	</Card.Header>

	<Card.Content>
		<div class="flex gap-4">
			{#if featuredMedia}
				<img
					src={featuredMedia?.media_details?.sizes?.medium?.source_url || featuredMedia?.source_url}
					alt={`Logo der Selbsthilfegruppe ${shg.title.rendered}`}
					class="h-24 w-24 rounded-lg border {imageObjectFitClass}"
				/>
			{/if}

			<Card.Description class="min-w-0 text-sm wrap-anywhere text-muted-foreground">
				<div class="mb-4 flex w-full flex-wrap gap-2">
					{#each terms as term (term.id)}
						{@const termDisplay = TAXONOMY_DISPLAY_MAP.gruppenmerkmal?.[term.slug]}
						{@const color = termDisplay?.color || getRandomTailwindColor(term.slug)}
						{@const Icon = termDisplay?.icon}

						<Badge class="bg-{color}-100 h-auto max-w-full py-1 text-{color}-950 whitespace-normal">
							{#if Icon}
								<Icon />
							{/if}
							{term.name}
						</Badge>
					{/each}
				</div>

				<div>
					{#if shg.distanceInMeters}
						<p class="my-3 flex items-center gap-2">
							<Navigation size={22} class="shrink-0" />
							<span>{Math.round(shg.distanceInMeters / 1000)} km entfernt</span>
						</p>
					{/if}
					<p class="my-3 flex items-center gap-2">
						<MapPin size={22} class="shrink-0" />
						<span class="line-clamp-4">
							{getAddressString(shg.acf.address, shg.acf.address_name)}
						</span>
					</p>
					{#if shg.acf.email}
						<p class="my-3 flex items-center gap-2">
							<Mail size={22} class="shrink-0" />
							<span>{decrypt(shg.acf.email)}</span>
						</p>
					{/if}
					{#if shg.acf.phone}
						<p class="my-3 flex items-center gap-2">
							<Phone size={22} class="shrink-0" aria-hidden="true" />
							<TelephoneAnchor phone={shg.acf.phone} class="text-primary" />
						</p>
					{/if}
				</div>
			</Card.Description>
		</div>
	</Card.Content>

	<Card.Footer class="mt-auto p-4">
		<a
			href={resolve(`shgs/${shg.slug}`)}
			class="ml-auto inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap text-primary"
		>
			Zur Gruppenseite
			<ArrowRight size={16} class="shrink-0" aria-hidden="true" />
		</a>
	</Card.Footer>
</Card.Root>
