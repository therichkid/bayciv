<script lang="ts">
	import BackButton from '#lib/components/back-button.svelte';
	import EventList from '#lib/components/event-list.svelte';
	import PostList from '#lib/components/post-list.svelte';
	import ShgHeader from '#lib/components/shg-header.svelte';
	import { decodeHtml } from '#lib/utils/html.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let { eutb, posts, events } = $derived(data);
	let title = $derived(decodeHtml(eutb.title.rendered));
</script>

<svelte:head>
	<title>{title} - BayCIV</title>
</svelte:head>

<article class="mx-auto w-full max-w-6xl min-w-0 space-y-8">
	<ShgHeader shg={eutb} />

	{#if eutb.content.rendered}
		<div class="wordpress-post-content prose flow-root max-w-3xl prose-a:text-primary">
			{@html eutb.content.rendered}
		</div>
	{/if}

	{#if posts.length}
		<section class="space-y-4" aria-labelledby="eutb-news">
			<h2 id="eutb-news" class="text-2xl font-semibold">Neuigkeiten</h2>
			<PostList {posts} class="xl:grid-cols-4" />
		</section>
	{/if}

	{#if events.length}
		<section class="space-y-4" aria-labelledby="eutb-events">
			<h2 id="eutb-events" class="text-xl font-semibold">Kommende Veranstaltungen</h2>
			<EventList {events} />
		</section>
	{/if}

	<BackButton />
</article>
