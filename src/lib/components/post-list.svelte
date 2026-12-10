<script lang="ts">
	import type { Custom_WP_REST_API_Posts } from '#lib/models/wordpress.js';
	import { cn } from '#lib/utils.js';
	import PostCard from './post-card.svelte';
	import LoadingStatus from './skeletons/loading-status.svelte';
	import PostCardSkeleton from './skeletons/post-card-skeleton.svelte';

	interface Props {
		posts: Custom_WP_REST_API_Posts;
		loading?: boolean;
		skeletonCount?: number;
		class?: string;
	}

	let { posts, loading = false, skeletonCount = 8, class: className }: Props = $props();
</script>

<LoadingStatus {loading} message="Beiträge werden geladen …" />

<div
	class={cn('grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:gap-7', className)}
	aria-busy={loading}
>
	{#if loading}
		{#each Array(skeletonCount) as _, i (i)}
			<PostCardSkeleton />
		{/each}
	{:else}
		{#each posts as post (post.id)}
			<PostCard {post} />
		{:else}
			<p class="col-span-full text-muted-foreground">Keine Beiträge vorhanden.</p>
		{/each}
	{/if}
</div>
