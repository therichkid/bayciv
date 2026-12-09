<script lang="ts">
	import BavariaMap from '#lib/components/bavaria-map.svelte';
	import FacilityCard from '#lib/components/facility-card.svelte';
	import FacilityMarker from '#lib/components/facility-marker.svelte';
	import * as InputGroup from '#lib/components/ui/input-group/index.js';
	import { Eraser, Search } from '@lucide/svelte';
	import type { Map } from 'svelte-maplibre';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let map = $state<Map>();
	let searchTerm = $state('');
	let activeFacility = $state<number | null>(null);
	let openFacility = $state<number | null>(null);

	let filteredFacilities = $derived.by(() => {
		const query = searchTerm.trim().toLowerCase();
		return query
			? data.facilities.filter((facility) => facility.title.rendered.toLowerCase().includes(query))
			: data.facilities;
	});

	function showOnMap(id: number, lng: number, lat: number) {
		map?.flyTo({ center: [lng, lat], essential: true });
		openFacility = openFacility === id ? null : id;
	}
</script>

<svelte:head>
	<title>Kliniken, Rehas, Beratungsstellen - BayCIV</title>
</svelte:head>

<div class="flex w-full flex-col gap-6 lg:h-[calc(100vh-256px)] lg:flex-row">
	<div class="flex h-full w-full min-w-0 flex-col">
		<div class="mb-8 px-2">
			<h1 class="my-6 text-lg font-semibold" aria-live="polite">
				{filteredFacilities.length}
				{filteredFacilities.length === 1 ? 'Einrichtung' : 'Einrichtungen'}
			</h1>

			<InputGroup.Root class="mb-4 py-6 text-lg">
				<InputGroup.Input
					type="text"
					aria-label="Suche nach Einrichtungen"
					placeholder="Suche nach Einrichtungen..."
					autofocus
					bind:value={searchTerm}
				/>
				<InputGroup.Addon>
					<Search aria-hidden="true" />
				</InputGroup.Addon>
				{#if searchTerm}
					<InputGroup.Addon align="inline-end">
						<InputGroup.Button aria-label="Suche zurücksetzen" onclick={() => (searchTerm = '')}>
							<Eraser aria-hidden="true" />
						</InputGroup.Button>
					</InputGroup.Addon>
				{/if}
			</InputGroup.Root>
		</div>

		<div
			class="grid grow auto-rows-max grid-cols-1 gap-6 overflow-x-hidden overflow-y-auto p-2 sm:grid-cols-2 xl:grid-cols-3"
		>
			{#each filteredFacilities as facility (facility.id)}
				{@const address = facility.acf.address}
				<FacilityCard
					{facility}
					class="h-full transition duration-300 hover:scale-[1.02] hover:shadow-lg"
					onShowOnMap={address && Number.isFinite(address.lng) && Number.isFinite(address.lat)
						? () => showOnMap(facility.id, address.lng, address.lat)
						: undefined}
					onmouseenter={() => (activeFacility = facility.id)}
					onmouseleave={() => (activeFacility = null)}
				/>
			{:else}
				<p class="col-span-full px-2 text-sm text-muted-foreground">Keine Einrichtungen gefunden.</p>
			{/each}
		</div>
	</div>

	<BavariaMap bind:map class="h-[calc(100vh-256px)] w-full min-w-0 rounded-lg lg:w-2/3">
		{#each filteredFacilities as facility (facility.id)}
			<FacilityMarker
				{facility}
				active={activeFacility === facility.id}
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
