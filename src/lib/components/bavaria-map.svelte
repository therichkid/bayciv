<script lang="ts">
	import bavariaGeoJson from '#lib/assets/bavaria.geo.json?raw';
	import { cn } from '#lib/utils.js';
	import { preferGermanMapLabels } from '#lib/utils/map.js';
	import type { Snippet } from 'svelte';
	import { FillLayer, GeoJSON, LineLayer, MapLibre, NavigationControl, type Map } from 'svelte-maplibre';

	interface Props {
		map?: Map;
		class?: string;
		children?: Snippet;
	}

	let { map = $bindable(), class: className, children }: Props = $props();

	const boundary = JSON.parse(bavariaGeoJson);
	const center: [number, number] = [11.431111, 48.7775];
	const bounds: [[number, number], [number, number]] = [
		[5, 44],
		[18, 54],
	];
</script>

<MapLibre
	bind:map
	{center}
	maxBounds={bounds}
	zoom={6.5}
	style="https://tiles.openfreemap.org/styles/bright"
	onload={preferGermanMapLabels}
	class={cn('@container/bavaria-map', className)}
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
