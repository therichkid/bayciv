<script lang="ts">
	import EventSection from '#lib/components/event-section.svelte';
	import PostList from '#lib/components/post-list.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import type { Custom_WP_REST_API_Posts } from '#lib/models/wordpress.js';
	import { getPosts } from '#lib/post.svelte.js';
	import { resolve } from '$app/paths';
	import { ArrowRight } from '@lucide/svelte';
	import { onMount } from 'svelte';

	const POST_LIMIT = 8;
	let posts = $state<Custom_WP_REST_API_Posts>([]);
	let loadingPosts = $state(true);
	let postLoadFailed = $state(false);

	onMount(async () => {
		try {
			posts = (await getPosts({ perPage: POST_LIMIT })).posts;
		} catch {
			postLoadFailed = true;
		} finally {
			loadingPosts = false;
		}
	});
</script>

<svelte:head>
	<title>Home - BayCIV</title>
</svelte:head>

<div class="w-full max-w-6xl min-w-0">
	<h2 class="mt-6 mb-4 text-2xl font-semibold sm:mt-12 sm:mb-8 sm:text-3xl">Neuigkeiten</h2>
	{#if postLoadFailed}
		<p class="text-muted-foreground">Die Beiträge konnten nicht geladen werden.</p>
	{:else}
		<PostList {posts} loading={loadingPosts} skeletonCount={POST_LIMIT} class="xl:grid-cols-4" />
	{/if}

	<div class="mt-6 flex justify-end">
		<Button href={resolve('/news')} size="lg" aria-label="Alle Neuigkeiten">
			Alle Neuigkeiten
			<ArrowRight size={16} class="shrink-0" aria-hidden="true" />
		</Button>
	</div>

	<h2 class="mt-12 mb-8 text-3xl font-semibold">Veranstaltungen</h2>
	<EventSection />
</div>
