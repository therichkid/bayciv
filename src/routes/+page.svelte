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
	let status = $state<'loading' | 'success' | 'error'>('loading');

	async function loadPosts() {
		status = 'loading';
		try {
			posts = (await getPosts({ perPage: POST_LIMIT })).posts;
			status = 'success';
		} catch {
			status = 'error';
		}
	}

	onMount(() => {
		void loadPosts();
	});
</script>

<svelte:head>
	<title>Home - BayCIV</title>
</svelte:head>

<div class="w-full max-w-6xl min-w-0">
	<h2 class="mt-6 mb-4 text-2xl font-semibold sm:mt-12 sm:mb-8 sm:text-3xl">Neuigkeiten</h2>
	<PostList
		{posts}
		loading={status === 'loading'}
		loadError={status === 'error'
			? { message: 'Die Beiträge konnten nicht geladen werden.', onretry: loadPosts }
			: undefined}
		skeletonCount={POST_LIMIT}
		class="xl:grid-cols-4"
	/>

	<div class="mt-6 flex justify-end">
		<Button href={resolve('/news')} size="lg" aria-label="Alle Neuigkeiten">
			Alle Neuigkeiten
			<ArrowRight size={16} class="shrink-0" aria-hidden="true" />
		</Button>
	</div>

	<h2 class="mt-12 mb-8 text-3xl font-semibold">Veranstaltungen</h2>
	<EventSection />
</div>
