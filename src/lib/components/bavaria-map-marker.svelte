<script lang="ts">
	import type { LngLatLike } from 'maplibre-gl';
	import type { Snippet } from 'svelte';
	import { Marker, Popup } from 'svelte-maplibre';

	interface Props {
		lngLat: LngLatLike;
		label: string;
		icon: Snippet;
		children: Snippet;
		active?: boolean;
		open?: boolean;
	}

	let { lngLat, label, icon, children, active = false, open = $bindable(false) }: Props = $props();
</script>

<Marker {lngLat} anchor="bottom" asButton class="hover:z-20 {active ? 'z-15' : 'z-10'}">
	<div class="flex flex-col items-center {active ? 'animate-bounce motion-reduce:animate-none' : ''}">
		{@render icon()}
	</div>
	<span class="sr-only">{label}</span>

	<Popup bind:open maxWidth="min(24rem, 50%)" offset={[0, -54]} popupClass="bavaria-map-popup">
		{@render children()}
	</Popup>
</Marker>
