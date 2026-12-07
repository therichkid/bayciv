<script lang="ts">
	import EventSection from '#lib/components/event-section.svelte';
	import PostList from '#lib/components/post-list.svelte';
</script>

<svelte:head>
	<title>Home - BayCIV</title>
</svelte:head>

<div class="w-full max-w-6xl min-w-0">
	<h2 class="mt-6 mb-4 text-2xl font-semibold sm:mt-12 sm:mb-8 sm:text-3xl">Neuigkeiten</h2>
	<PostList />

	<h2 class="mt-12 mb-8 text-3xl font-semibold">Veranstaltungen</h2>
	<EventSection />
</div>
