<script lang="ts">
	import BackButton from '#lib/components/back-button.svelte';
	import EventList from '#lib/components/event-list.svelte';
	import PostList from '#lib/components/post-list.svelte';
	import ShgHeader from '#lib/components/shg-header.svelte';
	import { decodeHtml } from '#lib/utils/html.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let { shg, posts, events } = $derived(data);
	let title = $derived(decodeHtml(shg.title.rendered));
</script>

<svelte:head>
	<title>{title} - Selbsthilfegruppen - BayCIV</title>
</svelte:head>

<article class="mx-auto w-full max-w-6xl min-w-0 space-y-8">
	<ShgHeader {shg} />

	{#if shg.content.rendered}
		<div class="wordpress-post-content prose flow-root max-w-3xl prose-a:text-primary">
			{@html shg.content.rendered}
		</div>
	{/if}

	{#if posts.length}
		<section class="space-y-4" aria-labelledby="shg-news">
			<h2 id="shg-news" class="text-2xl font-semibold">Neuigkeiten</h2>
			<PostList {posts} class="xl:grid-cols-4" />
		</section>
	{/if}

	{#if events.length}
		<section class="space-y-4" aria-labelledby="shg-events">
			<h2 id="shg-events" class="text-xl font-semibold">Kommende Veranstaltungen</h2>
			<EventList {events} />
		</section>
	{/if}

	<BackButton />
</article>
