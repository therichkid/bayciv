<script lang="ts">
	import type { WP_REST_API_Magazine } from '#lib/models/wordpress.js';
	import { getImageSrcset } from '#lib/utils/image.js';

	interface Props {
		magazine: WP_REST_API_Magazine;
		loading?: 'eager' | 'lazy';
	}

	let { magazine, loading = 'eager' }: Props = $props();
	let featuredMedia = $derived(magazine._embedded?.['wp:featuredmedia']?.[0]);
	let srcset = $derived(getImageSrcset(featuredMedia));
</script>

{#if featuredMedia?.source_url}
	<img
		src={featuredMedia.source_url}
		{srcset}
		alt={`Cover der Magazinausgabe ${magazine.title.rendered}`}
		width={featuredMedia.media_details?.width}
		height={featuredMedia.media_details?.height}
		{loading}
		class="aspect-210/297 w-full rounded-lg object-contain"
	/>
{:else}
	<div class="grid aspect-210/297 w-full place-items-center rounded-lg bg-muted p-4 text-center text-muted-foreground">
		Kein Cover verfügbar
	</div>
{/if}
