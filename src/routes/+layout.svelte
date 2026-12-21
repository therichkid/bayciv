<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import Footer from '#lib/components/footer.svelte';
	import BaycivBanner from '#lib/components/images/bayciv-banner.svelte';
	import LoadingStatus from '#lib/components/loading-status.svelte';
	import Navigation from '#lib/components/navigation/navigation.svelte';
	import MapListSkeleton from '#lib/components/skeletons/map-list-skeleton.svelte';
	import PostArchiveSkeleton from '#lib/components/skeletons/post-archive-skeleton.svelte';
	import TextSizeToggle from '#lib/components/text-size-toggle.svelte';
	import { Toaster } from '#lib/components/ui/sonner/index.js';
	import { navigating, page } from '$app/state';
	import './layout.css';
	import './tablepress.css';

	let { children } = $props();
	let isEventCalendar = $derived(page.route.id === '/events/[[year]]/[[month]]');
	let enteringArchive = $derived(
		['/news', '/erfahrungen', '/zahlen-fakten'].some((id) => id === navigating.to?.route.id && id !== page.route.id),
	);
	let enteringDirectory = $derived(
		['/shgs', '/einrichtungen'].some((id) => id === navigating.to?.route.id && id !== page.route.id),
	);
	let loading = $derived(enteringArchive || enteringDirectory);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>BayCIV</title>
</svelte:head>

<div class={['flex flex-col', isEventCalendar ? 'h-dvh overflow-hidden' : 'min-h-screen']}>
	<Toaster />

	<div class="hidden shrink-0 lg:block">
		<BaycivBanner />
	</div>

	<header
		class="@container-[scroll-state] sticky top-0 z-50 flex h-14 w-full shrink-0 items-center bg-background lg:h-auto"
	>
		<BaycivBanner compact />
		<Navigation />
		<div class="relative mr-4 ml-auto text-white lg:mr-6 lg:text-foreground">
			<TextSizeToggle />
		</div>
		<div
			class="pointer-events-none absolute inset-0 [@container_scroll-state(stuck:top)]:shadow-md"
			aria-hidden="true"
		></div>
	</header>

	<LoadingStatus {loading} message={enteringDirectory ? 'Verzeichnis wird geladen...' : 'Beiträge werden geladen...'} />

	<main class="flex min-h-0 flex-1 justify-center px-4 py-6 sm:px-8 lg:px-12" aria-busy={loading}>
		<div class={loading ? 'hidden' : 'contents'}>
			{@render children()}
		</div>
		{#if enteringArchive}
			<PostArchiveSkeleton />
		{:else if enteringDirectory}
			<MapListSkeleton />
		{/if}
	</main>

	{#if !isEventCalendar}<Footer />{/if}
</div>
