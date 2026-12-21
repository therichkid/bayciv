<script lang="ts">
	import bavariaGeoJson from '#lib/assets/bavaria.geo.json?raw';
	import MapSkeleton from '#lib/components/skeletons/map-skeleton.svelte';
	import { cn } from '#lib/utils.js';
	import { preferGermanMapLabels } from '#lib/utils/map.js';
	import { setWorkerUrl } from 'maplibre-gl';
	import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
	import type { Snippet } from 'svelte';
	import { FillLayer, GeoJSON, LineLayer, MapLibre, NavigationControl, type Map } from 'svelte-maplibre';
	import LoadError from './load-error.svelte';
	import LoadingStatus from './loading-status.svelte';

	interface Props {
		map?: Map;
		class?: string;
		children?: Snippet;
	}

	setWorkerUrl(workerUrl);

	let { map = $bindable(), class: className, children }: Props = $props();
	let status = $state<'loading' | 'ready' | 'error'>('loading');
	let loadAttempt = $state(0);

	$effect(() => {
		if (status !== 'loading') return;
		// A failed initial style request may never emit the map's load event.
		const timeout = window.setTimeout(() => (status = 'error'), 15_000);
		return () => window.clearTimeout(timeout);
	});

	function handleLoad(loadedMap: Map) {
		status = 'ready';
		preferGermanMapLabels(loadedMap);
	}

	function reloadMap() {
		status = 'loading';
		loadAttempt += 1;
	}

	const boundary = JSON.parse(bavariaGeoJson);
	const center: [number, number] = [11.431111, 48.7775];
	const bounds: [[number, number], [number, number]] = [
		[5, 44],
		[18, 54],
	];
</script>

<LoadingStatus loading={status === 'loading'} message="Karte wird geladen..." />

<div class={cn('relative isolate overflow-hidden', className)} aria-busy={status === 'loading'}>
	<div class={['h-full w-full', { invisible: status !== 'ready' }]}>
		{#key loadAttempt}
			<MapLibre
				bind:map
				{center}
				maxBounds={bounds}
				zoom={6.5}
				style="https://tiles.openfreemap.org/styles/bright"
				onload={handleLoad}
				onerror={() => (status = 'error')}
				class="@container/bavaria-map h-full w-full"
			>
				<GeoJSON id="bavaria-boundary" data={boundary}>
					<FillLayer paint={{ 'fill-color': '#3a2e87', 'fill-opacity': 0.02 }} />
					<LineLayer
						layout={{ 'line-cap': 'round', 'line-join': 'round' }}
						paint={{ 'line-color': '#3a2e87', 'line-width': 2 }}
					/>
				</GeoJSON>

				<NavigationControl position="top-right" />

				{@render children?.()}
			</MapLibre>
		{/key}
	</div>
	{#if status === 'loading'}
		<MapSkeleton class="absolute inset-0" />
	{:else if status === 'error'}
		<div class="absolute inset-0 grid place-items-center bg-muted p-4">
			<LoadError message="Die Karte ist derzeit nicht verfügbar." onretry={reloadMap} />
		</div>
	{/if}
</div>
