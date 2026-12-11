<script lang="ts">
	import BeratungsstelleIcon from '#lib/assets/map/beratungsstelle.png';
	import KlinikIcon from '#lib/assets/map/klinik.png';
	import RehaIcon from '#lib/assets/map/reha.png';
	import BavariaMapMarker from '#lib/components/bavaria-map-marker.svelte';
	import FacilityCard from '#lib/components/facility-card.svelte';
	import type { WP_REST_API_Facility } from '#lib/models/wordpress.js';
	import { decodeHtml } from '#lib/utils/html.js';
	import { getEmbeddedTaxonomyTerms } from '#lib/utils/taxonomy.js';
	import { MapPin } from '@lucide/svelte';

	interface Props {
		facility: WP_REST_API_Facility & { distanceInMeters?: number };
		active?: boolean;
		open?: boolean;
	}

	let { facility, active = false, open = $bindable(false) }: Props = $props();

	const icons: Record<string, string | undefined> = {
		beratungsstelle: BeratungsstelleIcon,
		klinik: KlinikIcon,
		reha: RehaIcon,
	};

	let { acf } = $derived(facility);
	let title = $derived(decodeHtml(facility.title.rendered));
	let term = $derived(getEmbeddedTaxonomyTerms(facility._embedded, 'einrichtungstyp')[0]);
	let iconUrl = $derived(term && icons[term.slug]);
</script>

{#if acf.address && Number.isFinite(acf.address.lng) && Number.isFinite(acf.address.lat)}
	<BavariaMapMarker lngLat={[acf.address.lng, acf.address.lat]} label={title} {active} bind:open>
		{#snippet icon()}
			{#if iconUrl}
				<img
					src={iconUrl}
					alt={`Logo der Einrichtung ${facility.title.rendered}`}
					width="40"
					height="62"
					class="h-15 w-auto"
				/>
			{:else}
				<MapPin class="size-12 text-primary" aria-hidden="true" />
			{/if}
		{/snippet}

		<FacilityCard {facility} class="w-full min-w-0" />
	</BavariaMapMarker>
{/if}
