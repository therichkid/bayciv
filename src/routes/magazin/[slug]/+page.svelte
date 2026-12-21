<script lang="ts">
	import BackButton from '#lib/components/back-button.svelte';
	import MagazineCover from '#lib/components/magazine-cover.svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import { decodeHtml } from '#lib/utils/html.js';
	import { getEmbeddedTaxonomyTerms } from '#lib/utils/taxonomy.js';
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let title = $derived(decodeHtml(data.magazine.title.rendered));
</script>

<svelte:head>
	<title>{title} - HörGut - BayCIV</title>
</svelte:head>

<div class="w-full max-w-6xl">
	<h1 class="text-2xl font-semibold">{title}</h1>
	<p class="mt-2 mb-8 text-muted-foreground">Ausgabe {data.magazine.acf.ausgabe}</p>

	<div class="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
		<div class="mx-auto w-full max-w-md">
			<MagazineCover magazine={data.magazine} />
		</div>
		<section aria-labelledby="magazine-contents">
			<h2 id="magazine-contents" class="mb-4 text-xl font-semibold">Inhaltsverzeichnis</h2>
			{#if data.articles.length > 0}
				<ol class="space-y-4">
					{#each data.articles as article, i (article.id)}
						{const author = $derived(article.acf.author_override || article._embedded.author[0].name)}
						{const categories = $derived(getEmbeddedTaxonomyTerms(article._embedded, 'category'))}
						<li>
							<a
								href={resolve('/news/[slug]', { slug: article.slug })}
								class="font-semibold wrap-anywhere text-primary underline-offset-4 hover:underline focus-visible:underline"
							>
								{decodeHtml(article.title.rendered)}
							</a>
							{#if author}
								<p class="mt-1 text-sm text-muted-foreground">von {author}</p>
							{/if}
							{#if categories.length > 0}
								<div class="mt-2 flex flex-wrap gap-2">
									{#each categories as category (category.id)}
										<Badge variant="secondary" class="h-auto whitespace-normal">{category.name}</Badge>
									{/each}
								</div>
							{/if}
							{#if i < data.articles.length - 1}
								<Separator class="mt-4 h-px w-full" />
							{/if}
						</li>
					{/each}
				</ol>
			{:else}
				<p class="text-muted-foreground">Für diese Ausgabe sind keine Artikel verfügbar.</p>
			{/if}
		</section>
	</div>

	<div class="mt-8">
		<BackButton />
	</div>
</div>
