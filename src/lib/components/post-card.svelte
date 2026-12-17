<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import type { Custom_WP_REST_API_Post } from '#lib/models/wordpress.js';
	import { getImageSrcset } from '#lib/utils/image.js';
	import { getGroupNames } from '#lib/utils/shg.js';
	import { resolve } from '$app/paths';
	import { ArrowRight } from '@lucide/svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	interface Props extends HTMLAnchorAttributes {
		post: Custom_WP_REST_API_Post;
	}

	let { post }: Props = $props();

	let featuredMedia = $derived(post._embedded?.['wp:featuredmedia']?.[0]);
	let imageSrc = $derived(featuredMedia?.media_details?.sizes?.medium?.source_url || featuredMedia?.source_url);
	let author = $derived(post.acf?.author_override || post._embedded?.author?.[0]?.name);
	let groupNames = $derived(getGroupNames(post._embedded?.['wp:term']));
</script>

<a href={resolve(`news/${post.slug}`)} class="min-w-0 wrap-anywhere">
	<Card.Root class="h-full p-0 transition duration-300 hover:scale-[1.02] hover:shadow-lg">
		<div class="relative h-40 w-full overflow-hidden rounded-t-lg bg-muted sm:h-48">
			{#if groupNames.length > 0}
				<div class="absolute inset-x-3 top-3 flex flex-wrap gap-1">
					{#each groupNames as groupName, i (i)}
						<span
							class="rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-primary-foreground shadow-sm backdrop-blur-sm"
						>
							{groupName}
						</span>
					{/each}
				</div>
			{/if}
			{#if imageSrc}
				<img
					src={imageSrc}
					srcset={getImageSrcset(featuredMedia)}
					alt={featuredMedia?.alt_text || featuredMedia?.caption?.rendered || post.title.rendered}
					class="h-full w-full object-cover"
				/>
			{/if}
		</div>

		<Card.Content class="px-4">
			<Card.Title title={post.title.rendered} class="mb-2 line-clamp-2 text-lg font-semibold">
				{@html post.title.rendered}
			</Card.Title>

			<Card.Description>
				<p class="mb-2 text-xs text-muted-foreground">
					{new Date(post.date).toLocaleDateString('de-DE', { day: 'numeric', month: 'short', year: 'numeric' })}
					{#if author}· von {author}{/if}
				</p>

				<p class="line-clamp-5 text-sm text-foreground">
					{@html post.excerpt.rendered}
				</p>
			</Card.Description>
		</Card.Content>

		<Card.Footer class="mt-auto p-4">
			<span class="ml-auto inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap text-primary">
				Weiterlesen
				<ArrowRight size={16} class="shrink-0" aria-hidden="true" />
			</span>
		</Card.Footer>
	</Card.Root>
</a>
