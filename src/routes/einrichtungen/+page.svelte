<script lang="ts">
	import BavariaMap from '#lib/components/bavaria-map.svelte';
	import FacilityMarker from '#lib/components/facility-marker.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let openFacility = $state<number | null>(null);
</script>

<svelte:head>
	<title>Kliniken, Rehas, Beratungsstellen - BayCIV</title>
</svelte:head>

<div class="flex w-full flex-col gap-6 lg:h-[calc(100vh-256px)] lg:flex-row">
	<!-- Platz für Suche und Einrichtungsliste. -->
	<div class="hidden h-full w-full lg:block"></div>

	<BavariaMap class="h-[calc(100vh-256px)] w-full min-w-0 rounded-lg lg:w-2/3">
		{#each data.facilities as facility (facility.id)}
			<FacilityMarker
				{facility}
				bind:open={
					() => openFacility === facility.id,
					(open) => {
						if (open) openFacility = facility.id;
						else if (openFacility === facility.id) openFacility = null;
					}
				}
			/>
		{/each}
	</BavariaMap>
</div>
