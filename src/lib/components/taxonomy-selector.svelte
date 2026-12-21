<script lang="ts">
	import { badgeVariants } from '#lib/components/ui/badge/index.js';
	import { TAXONOMY_DISPLAY_MAP } from '#lib/constants/taxonomy.js';
	import { getTaxonomyTerms, taxonomyState } from '#lib/taxonomy.svelte.js';
	import { cn } from '#lib/utils.js';
	import { getRandomTailwindColor } from '#lib/utils/random.js';
	import { Check } from '@lucide/svelte';
	import LoadError from './load-error.svelte';
	import LoadingStatus from './loading-status.svelte';
	import TaxonomySelectorSkeleton from './skeletons/taxonomy-selector-skeleton.svelte';

	interface Props {
		slug: string;
		selectedTermIds?: number[];
		onTermIdChange?: (selectedTermIds: number[]) => void;
	}

	let { slug, selectedTermIds = $bindable([]), onTermIdChange = () => {} }: Props = $props();

	let cachedTerms = $derived(taxonomyState.taxonomyTermsBySlug[slug]);
	let taxonomyTerms = $derived(cachedTerms ? [...cachedTerms].sort((a, b) => a.name.localeCompare(b.name)) : []);
	let failedSlug = $state<string | null>(null);
	let loadAttempt = $state(0);
	let loading = $derived(!cachedTerms && failedSlug !== slug);

	$effect(() => {
		const currentSlug = slug;
		const attempt = loadAttempt;
		if (cachedTerms) return;

		failedSlug = null;
		let active = true;
		void getTaxonomyTerms(currentSlug).catch(() => {
			if (active && loadAttempt === attempt) failedSlug = currentSlug;
		});
		return () => {
			active = false;
		};
	});

	const toggleTermId = (id: number) => {
		if (selectedTermIds.includes(id)) {
			selectedTermIds = selectedTermIds.filter((termId) => termId !== id);
		} else {
			selectedTermIds = [...selectedTermIds, id];
		}

		onTermIdChange(selectedTermIds);
	};
</script>

<LoadingStatus {loading} message="Filter werden geladen..." />

<div class="flex h-full w-full flex-wrap gap-2" aria-busy={loading}>
	{#if loading}
		<TaxonomySelectorSkeleton />
	{:else if cachedTerms && taxonomyTerms.length > 0}
		{#each taxonomyTerms as term (term.id)}
			{const termDisplay = $derived(TAXONOMY_DISPLAY_MAP[slug]?.[term.slug])}
			{const color = $derived(termDisplay?.color || getRandomTailwindColor(term.slug))}
			{const Icon = $derived(termDisplay?.icon)}

			<button
				data-slot="badge"
				type="button"
				class={cn(badgeVariants(), `h-fit bg-${color}-100 py-1 text-${color}-950 hover:bg-${color}-200`)}
				aria-pressed={selectedTermIds.includes(term.id)}
				onclick={() => toggleTermId(term.id)}
			>
				{#if Icon}
					<Icon />
				{/if}
				{term.name}
				({term.count})
				{#if selectedTermIds.includes(term.id)}
					<Check class="ml-1" strokeWidth={3} />
				{/if}
			</button>
		{/each}
	{:else if cachedTerms}
		<p class="text-sm text-muted-foreground">Keine Filter verfügbar.</p>
	{:else}
		<LoadError message="Die Filter konnten nicht geladen werden." onretry={() => (loadAttempt += 1)} />
	{/if}
</div>
