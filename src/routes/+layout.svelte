<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import Footer from '#lib/components/footer.svelte';
	import BaycivBanner from '#lib/components/images/bayciv-banner.svelte';
	import Navigation from '#lib/components/navigation/navigation.svelte';
	import { Toaster } from '#lib/components/ui/sonner/index.js';
	import './layout.css';
	import './tablepress.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>BayCIV</title>
</svelte:head>

<div class="flex min-h-screen flex-col">
	<Toaster />

	<div class="hidden lg:block">
		<BaycivBanner />
	</div>

	<header class="sticky top-0 z-50 flex h-14 w-full shrink-0 items-center bg-background lg:h-auto">
		<BaycivBanner compact />
		<Navigation />
	</header>

	<main class="flex flex-1 justify-center px-4 py-6 sm:px-8 lg:px-12">
		{@render children()}
	</main>

	<Footer />
</div>
