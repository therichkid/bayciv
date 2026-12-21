<script lang="ts">
	import PostArchivePage from '#lib/components/post-archive-page.svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { NEWS_CATEGORIES } from '#lib/post-categories.js';
	import { resolve } from '$app/paths';
	import { Check } from '@lucide/svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<PostArchivePage {data}>
	{#snippet filters()}
		<nav aria-label="Nach News-Kategorie filtern" class="mb-6 flex flex-wrap gap-2">
			{#each Object.entries(NEWS_CATEGORIES) as [slug, { label }] (slug)}
				{const active = $derived(data.activeCategory === slug)}
				<Badge
					href={`${resolve('/news')}${active ? '' : `?kategorie=${slug}`}`}
					variant={active ? 'default' : 'outline'}
					aria-current={active ? 'page' : undefined}
					aria-label={active ? `${label}: Filter entfernen` : undefined}
					class="min-h-8 px-3 text-sm"
				>
					{label}
					{#if active}
						<Check aria-hidden="true" />
					{/if}
				</Badge>
			{/each}
		</nav>
	{/snippet}
</PostArchivePage>
