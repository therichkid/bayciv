<script lang="ts">
	import MagazineCover from '#lib/components/magazine-cover.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { resolve } from '$app/paths';
	import { FileText } from '@lucide/svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Hörgut - BayCIV</title>
</svelte:head>

<div class="w-full max-w-7xl min-w-0">
	<h1 class="mt-6 mb-4 text-2xl font-semibold">HörGut</h1>

	<Button
		href="https://admin.bayciv.de/wp-content/uploads/2026/10/HoerGut-Register-01-15_fuer-BayCIV.pdf"
		variant="link"
		target="_blank"
		rel="noopener noreferrer"
		class="mb-4 px-0"
	>
		<FileText aria-hidden="true" />
		Autoren- und Inhaltsregister (PDF)
		<span class="sr-only"> - öffnet in einem neuen Tab</span>
	</Button>

	{#if data.magazines.length > 0}
		<ul class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
			{#each data.magazines as magazine, i (magazine.id)}
				<li>
					<a
						href={resolve('/magazin/[slug]', { slug: magazine.slug })}
						class="block text-center underline-offset-4 duration-300 hover:scale-[1.02] hover:underline"
					>
						<MagazineCover {magazine} loading={i < 3 ? 'eager' : 'lazy'} />
						<span class="mt-3 block font-medium">
							<span class="sr-only">Ausgabe </span>
							{magazine.acf.ausgabe}
						</span>
					</a>
				</li>
			{/each}
		</ul>
	{:else}
		<p class="text-muted-foreground">Derzeit sind keine Magazinausgaben verfügbar.</p>
	{/if}
</div>
